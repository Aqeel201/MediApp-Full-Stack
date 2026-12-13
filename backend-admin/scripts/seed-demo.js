// Seeds demo data (fake customers, medicines, orders, sales). No real personal data.
// Usage: MONGODB_URI=... ADMIN_EMAIL=... ADMIN_PASSWORD=... node scripts/seed-demo.js
require('dotenv').config();
const { MongoClient, ObjectId } = require('mongodb');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const addDemoMedicines = require('./add-demo-medicines');
async function seedDemo(db) {
  for (const k of ['categories','medicines','orders','inpersonsales','transactions','feedbacks','chatmessages','medicinereminders','carts']) await db.collection(k).deleteMany({});
  await db.collection('users').deleteMany({ role: 'user' });
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@mediapp.com';
  let admin = await db.collection('users').findOne({ email: adminEmail });
  if (!admin) {
    if (!process.env.ADMIN_PASSWORD) throw new Error('Set ADMIN_PASSWORD to create the demo admin');
    admin = { _id: new ObjectId(), id: uuidv4(), firstName: 'Store', lastName: 'Admin', email: adminEmail, password: bcrypt.hashSync(process.env.ADMIN_PASSWORD, 10), role: 'admin', createdAt: new Date().toISOString(), __v: 0 };
    await db.collection('users').insertOne(admin);
  } else if (process.env.ADMIN_PASSWORD && process.env.ADMIN_RESET_PASSWORD === 'true') {
    await db.collection('users').updateOne({ _id: admin._id }, { $set: { password: bcrypt.hashSync(process.env.ADMIN_PASSWORD, 10) } });
  }
  await db.collection('users').updateOne({ _id: admin._id }, { $set: { firstName: 'Store', lastName: 'Admin', role: 'admin' } });
  const day = 864e5, now = Date.now();
  const cats = ['Pain Relief','Antibiotics','Diabetes','Allergy','Digestive','Herbal','Homeopathy','Respiratory'];
  await db.collection('categories').insertMany(cats.map(name => ({ name, __v: 0 })));
  const M = (name, manufacturer, category, medicineType, price, quantity, expDays, dosage, image, description) =>
    ({ _id: new ObjectId(), name, manufacturer, category, medicineType, price, quantity, expiryDate: new Date(now + expDays*day), dosage, image, description, dosesPerUnit: medicineType==='Syrup'?20:10, remainingDoses: 0, likes: [], __v: 0 });
  const meds = [
    M('Paracetamol 500mg','Irza Pharma','Pain Relief','Tablet',120,240,420,'1-2 tablets every 6 hours','/assets/demo/paracetamol.jpg','Relieves mild to moderate pain and reduces fever.'),
    M('Ibuprofen 400mg','Strava','Pain Relief','Tablet',180,150,300,'1 tablet after meals, up to 3 times a day','/assets/demo/ibuprofen.jpg','Anti-inflammatory pain reliever for headache, toothache and muscle pain.'),
    M('Aspirin 100mg','Traphaco','Pain Relief','Tablet',95,8,210,'1 tablet daily','/assets/demo/aspirin.png','Low-dose aspirin used for heart protection on doctor advice.'),
    M('Azithromycin 500mg','Strava','Antibiotics','Tablet',450,60,25,'1 tablet daily for 3 days','/assets/demo/azithromycin.jpg','Macrolide antibiotic for respiratory and skin infections.'),
    M('Metformin 500mg','Zanza Pharma','Diabetes','Tablet',260,5,365,'1 tablet twice daily with meals','/assets/demo/metformin.jpg','First-line medicine to control blood sugar in type 2 diabetes.'),
    M('Omeprazole 20mg','Generic','Digestive','Capsule',220,90,18,'1 capsule before breakfast','/assets/demo/omeprazole.webp','Proton pump inhibitor that reduces stomach acid.'),
    M('Ginger Root 550mg','Nature\'s Bounty','Herbal','Capsule',1450,35,500,'1 capsule daily','/assets/demo/herbal.png','Herbal supplement that supports digestive health.'),
    M('Nux Vomica Syrup','BM (Private) Ltd','Homeopathy','Syrup',380,6,12,'1 teaspoon twice daily','/assets/demo/homeopathic.png','Homeopathic syrup for indigestion and acidity.'),
  ];
  await db.collection('medicines').insertMany(meds);
  const catalog = await addDemoMedicines(db); // ~140 well-known Pakistani brands with images
  const people = [['Ali','Raza','Satellite Town, Skardu'],['Sara','Khan','F-10 Markaz, Islamabad'],['Hamza','Iqbal','Gulberg III, Lahore'],['Ayesha','Noor','Hussainabad, Skardu'],['Bilal','Ahmed','Saddar, Rawalpindi'],['Fatima','Zahra','Johar Town, Lahore']];
  const users = people.map(([f,l,a],i) => ({ _id: new ObjectId(), id: 'demo-user-'+(i+1), firstName: f, lastName: l, email: (f+'.'+l).toLowerCase()+'@example.com', password: bcrypt.hashSync('demo1234',10), role:'user', CNICNo:'', phone:'0300-0000'+String(100+i), address:a, dob:'', profileImage:null, createdAt: new Date(now - (20-i*3)*day), __v:0 }));
  await db.collection('users').insertMany(users);
  const item = (m,q) => ({ _id: String(m._id), name: m.name, price: m.price, cartQuantity: q, image: m.image });
  const orders = [
    [0,[item(meds[0],2),item(meds[5],1)],'Cash on Delivery','pending','unpaid',0.1],
    [1,[item(meds[3],1)],'Easypaisa','accepted','paid',0.4],
    [2,[item(meds[1],2),item(meds[6],1)],'Cash on Delivery','accepted','paid',1.2],
    [3,[item(meds[4],2)],'Easypaisa','pending','unpaid',0.2],
    [4,[item(meds[7],1),item(meds[0],1)],'Cash on Delivery','rejected','unpaid',3],
    [5,[item(meds[2],3)],'Easypaisa','accepted','paid',5],
    [0,[item(meds[6],1)],'Cash on Delivery','accepted','paid',9],
  ].map(([u,items,pm,st,ps,ago]) => { const U=users[u]; const tot=items.reduce((s,i)=>s+i.price*i.cartQuantity,0); const d=new Date(now-ago*day);
    return { userId:U.email, shippingEmail:U.email, billingEmail:U.email, shippingAddress:{firstName:U.firstName,lastName:U.lastName,streetAddress:U.address,phoneNumber:U.phone}, billingAddress:{firstName:U.firstName,lastName:U.lastName,streetAddress:U.address,phoneNumber:U.phone}, shippingMethod:1, paymentMethod:pm, cartItems:items, shippingFee:150, orderTotal:tot+150, location:{latitude:35.297,longitude:75.633}, status:st, paymentStatus:ps, date:d, transactionId:null, statusUpdateHistory:[{status:st,timestamp:d}], __v:0 }; });
  await db.collection('orders').insertMany(orders);
  const sales = [[0,4,'Walk-in customer',0.05],[1,2,'Usman',0.3],[5,1,'Walk-in customer',1],[3,1,'Zainab',2],[6,1,'Walk-in customer',4],[0,10,'Clinic order',6]].map(([mi,q,cn,ago])=>({ medicineId: meds[mi]._id, medicineName: meds[mi].name, quantitySold:q, unitType:'Pack', saleDate:new Date(now-ago*day), customerName:cn, customerContact:'', adminId: admin.id, totalAmount: meds[mi].price*q, __v:0 }));
  await db.collection('inpersonsales').insertMany(sales);
  await db.collection('transactions').insertMany([
    { userId: users[0].email, walletNumber:'0345-0000100', walletName:'Easypaisa', transactionID:'EP-DEMO-48302', depositAmount:610, status:'Pending', createdAt:new Date(now-0.05*day), __v:0 },
    { userId: users[0].email, walletNumber:'0345-0000100', walletName:'Easypaisa', transactionID:'EP-DEMO-46871', depositAmount:1600, status:'Accepted', createdAt:new Date(now-9*day), __v:0 },
    { userId: users[1].email, walletNumber:'0345-0000111', walletName:'Easypaisa', transactionID:'EP-DEMO-48213', depositAmount:600, status:'Accepted', createdAt:new Date(now-0.4*day), __v:0 },
    { userId: users[3].email, walletNumber:'0345-0000222', walletName:'Easypaisa', transactionID:'EP-DEMO-48251', depositAmount:670, status:'Pending', createdAt:new Date(now-0.2*day), __v:0 },
    { userId: users[5].email, walletNumber:'0345-0000333', walletName:'Easypaisa', transactionID:'EP-DEMO-47120', depositAmount:435, status:'Accepted', createdAt:new Date(now-5*day), __v:0 },
  ]);
  await db.collection('feedbacks').insertMany([
    { userId: users[1].id, userName:'Sara Khan', userProfileImage:'', rating:5, comment:'Ordered at night and got my medicines next morning. Very easy to use!', createdAt:new Date(now-1*day), __v:0 },
    { userId: users[2].id, userName:'Hamza Iqbal', userProfileImage:'', rating:4, comment:'Medicine reminders are really helpful for my father.', createdAt:new Date(now-3*day), __v:0 },
    { userId: users[3].id, userName:'Ayesha Noor', userProfileImage:'', rating:5, comment:'Easypaisa payment worked smoothly. Great service in Skardu.', createdAt:new Date(now-6*day), __v:0 },
  ]);
  await db.collection('chatmessages').insertMany([
    { sender: users[0].id, receiver:'admin', type:'text', content:'Assalam o Alaikum, is Azithromycin 500mg available?', timestamp:new Date(now-50*60e3) },
    { sender:'admin', receiver: users[0].id, type:'text', content:'Walaikum Salam! Yes, it is in stock. You can order it from the app.', timestamp:new Date(now-45*60e3) },
    { sender: users[0].id, receiver:'admin', type:'text', content:'Great, placing the order now. Thank you!', timestamp:new Date(now-40*60e3) },
  ]);
  console.log('Demo data seeded:', meds.length + catalog.inserted, 'medicines,', users.length, 'customers,', orders.length, 'orders');
}

module.exports = seedDemo;

if (require.main === module) {
  (async () => {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mediapp_demo';
    const c = await MongoClient.connect(uri);
    try { await seedDemo(c.db(process.env.DB_NAME || undefined)); } finally { await c.close(); }
  })().catch((e) => { console.error(e); process.exit(1); });
}
