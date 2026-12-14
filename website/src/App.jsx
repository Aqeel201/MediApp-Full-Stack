import {
  Activity,
  Apple,
  BadgeCheck,
  Banknote,
  Bell,
  Boxes,
  Check,
  ChevronRight,
  ClipboardList,
  CreditCard,
  Database,
  Download,
  FileClock,
  HeartPulse,
  History,
  LayoutDashboard,
  LockKeyhole,
  MapPin,
  Moon,
  PackageCheck,
  Pill,
  Play,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  TabletSmartphone,
  Truck,
  UserCog,
} from 'lucide-react';
import heroImage from './assets/mediapp-hero.png';
import mediAppLogo from './assets/mediapp-logo.png';
import appSplash from './assets/demo-screens/app-splash.jpg';
import appRegister from './assets/demo-screens/app-register.jpg';
import appDetails from './assets/demo-screens/app-details.jpg';
import appConfirmation from './assets/demo-screens/app-confirmation.jpg';
import appProfile from './assets/demo-screens/app-profile.jpg';
import appChatbot from './assets/demo-screens/app-chatbot.jpg';
import adminDashboard from './assets/demo-screens/admin-dashboard.jpg';
import adminOrders from './assets/demo-screens/admin-orders.jpg';
import adminProducts from './assets/demo-screens/admin-products.jpg';
import adminMedicines from './assets/demo-screens/admin-medicines.jpg';

const releaseBase = 'https://github.com/Aqeel201/MediApp-Full-Stack/releases/download/v1.0.0';
// Always points at the newest GitHub release (APK is attached there).
const apkDownloadUrl = 'https://github.com/Aqeel201/MediApp-Full-Stack/releases/latest';
const mobileDemoUrl = `${releaseBase}/MediApp_Demo.mp4`;
const adminDemoUrl = `${releaseBase}/Demo_AdminPanel_MediApp.mp4`;

const navItems = [
  ['Home', '#home'],
  ['Features', '#features'],
  ['How It Works', '#how-it-works'],
  ['Screens', '#screens'],
  ['FAQ', '#faq'],
  ['Download', '#download'],
];

const highlights = [
  { icon: Activity, title: '24/7 App Access', text: 'Order essentials anytime from your phone.' },
  { icon: Truck, title: 'Fast Delivery in Skardu', text: 'Local delivery options for urgent needs.' },
  { icon: ShieldCheck, title: 'Secure User Accounts', text: 'Login, profile, password, and order privacy.' },
  { icon: Search, title: 'Easy Medicine Search', text: 'Find products by name, type, or category.' },
  { icon: Boxes, title: 'Multiple Categories', text: 'Medicines, kits, devices, skincare, and dental care.' },
];

const features = [
  ['Online Medicine Ordering', 'Browse products, add to cart, and place medicine orders from the MediApp mobile app.', Pill],
  ['Medicine Categories', 'Organized pharmacy sections help users find the right items without confusion.', Boxes],
  ['Medical Kit Products', 'First-aid and medical kit items presented with clear product details.', PackageCheck],
  ['Health Devices', 'Devices such as thermometers, BP monitors, and care equipment can be listed and sold.', HeartPulse],
  ['Skincare Products', 'A separate skincare category supports daily care and pharmacy cosmetic products.', Sparkles],
  ['Dental Care Products', 'Users can shop toothpaste, brushes, oral care kits, and related dental items.', BadgeCheck],
  ['Cart and Checkout', 'A simple cart flow lets customers review quantities, delivery charges, and total price.', ShoppingCart],
  ['Order History', 'Customers can view previous orders and understand their purchase timeline.', History],
  ['Transaction History', 'Payment and order transaction records stay accessible inside the app.', FileClock],
  ['User Profile Management', 'Users can manage account details, contact information, and delivery profile.', UserCog],
  ['Change Password', 'Secure password update support keeps accounts protected.', LockKeyhole],
  ['Dark Mode Support', 'The React Native app supports comfortable viewing through dark mode.', Moon],
  ['Location-Based Delivery', 'Delivery flow is designed for local Skardu service areas.', MapPin],
  ['COD and EasyPaisa', 'Customers can choose Cash on Delivery or EasyPaisa payment methods.', WalletIcon],
  ['Smart Medicine Search', 'Search by medicine name or category for faster product discovery.', Search],
  ['Admin Order Management', 'The pharmacy admin panel helps accept, reject, and manage incoming orders.', LayoutDashboard],
];

const steps = [
  ['01', 'Create Account / Login', 'Register securely or sign in to your MediApp account.'],
  ['02', 'Search or Browse Medicines', 'Use category filters or medicine search to find products quickly.'],
  ['03', 'Add to Cart and Select Delivery', 'Review items, choose delivery type, and pick a payment method.'],
  ['04', 'Confirm Order and Receive Delivery', 'Place the order and receive delivery from Shakeel Pharmacy in Skardu.'],
];

const categories = [
  ['Medicines', 'Daily medicines and pharmacy essentials.', Pill],
  ['Medical Kit', 'First-aid kits and care supplies.', PackageCheck],
  ['Corona Help', 'Health safety and protective care items.', ShieldCheck],
  ['Health Devices', 'Devices for home health monitoring.', HeartPulse],
  ['Skin Care', 'Dermatology and skincare products.', Sparkles],
  ['Dental Care', 'Oral hygiene and dental products.', BadgeCheck],
];

const screens = [
  ['Launch Screen', 'MediApp branded startup experience.', appSplash],
  ['Create Account', 'Secure registration flow for new pharmacy customers.', appRegister],
  ['Medicine List', 'Search, category filters, medicine cards, and price details.', appDetails],
  ['Order Confirmation', 'Clear order summary after checkout completion.', appConfirmation],
  ['Profile and Settings', 'User profile, settings, location, and order options.', appProfile],
  ['MediApp AI ChatBot', 'Support-style chat screen for medicine guidance and questions.', appChatbot],
];

const adminScreens = [
  ['Dashboard Overview', 'Pharmacy shelf dashboard with live management cards.', adminDashboard],
  ['Online Orders', 'Incoming orders with user details, status, and action buttons.', adminOrders],
  ['Product Management', 'Medicine/product table with prices, stock, and status controls.', adminProducts],
  ['Medicine Catalogue', 'Visual product shelf for categories and stock management.', adminMedicines],
];

const demoVideos = [
  {
    title: 'MediApp Mobile Demo',
    text: 'Real mobile app walkthrough showing registration, medicine browsing, checkout, profile, and chatbot screens.',
    src: mobileDemoUrl,
    poster: appDetails,
  },
  {
    title: 'MediApp Admin Panel Demo',
    text: 'Web admin panel walkthrough for dashboard, online orders, products, categories, and pharmacy operations.',
    src: adminDemoUrl,
    poster: adminDashboard,
  },
];

const adminItems = [
  'Add medicines',
  'Manage categories',
  'View users',
  'Accept/reject orders',
  'Stock updates after order acceptance',
  'Dashboard statistics',
];

const reasons = [
  'Easy access to medicines in Skardu',
  'Time-saving and user-friendly ordering',
  'Designed for local pharmacy needs',
  'Secure login and profile system',
  'Simple checkout process',
  'Helpful for remote and limited access areas',
];

const faqs = [
  ['Is MediApp available in Skardu?', 'Yes. MediApp is designed for Shakeel Pharmacy, Skardu, with local delivery support.'],
  ['Can I pay through EasyPaisa?', 'Yes. The app supports EasyPaisa along with Cash on Delivery.'],
  ['Can I track my orders?', 'Users can review order history and check order status from the app.'],
  ['Is Cash on Delivery available?', 'Yes. Cash on Delivery is included as a payment option.'],
  ['Can I search medicines by category?', 'Yes. Users can search by medicine name and browse by category.'],
  ['Does MediApp support dark mode?', 'Yes. Dark mode support is part of the mobile app experience.'],
];

function WalletIcon(props) {
  return <CreditCard {...props} />;
}

function SectionHeader({ kicker, title, text }) {
  return (
    <div className="sectionHeader">
      <span>{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function IconCard({ icon: Icon, title, text }) {
  return (
    <article className="iconCard">
      <div className="iconBox">
        <Icon size={24} />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function PhoneMockup({ title, lines, variant = 'teal' }) {
  return (
    <article className={`screenPhone ${variant}`}>
      <div className="speaker" />
      <div className="screenTop">
        <span>MediApp</span>
        <Bell size={14} />
      </div>
      <h3>{title}</h3>
      <div className="mockSearch" />
      <div className="mockRows">
        {lines.map((line) => (
          <div className="mockRow" key={line}>
            <span />
            <strong>{line}</strong>
          </div>
        ))}
      </div>
    </article>
  );
}

function VideoCard({ title, text, src, poster }) {
  return (
    <article className="videoCard">
      <video
        controls
        muted
        preload="metadata"
        poster={poster}
        onLoadedMetadata={(event) => {
          event.currentTarget.defaultPlaybackRate = 2;
          event.currentTarget.playbackRate = 2;
        }}
        onPlay={(event) => {
          event.currentTarget.playbackRate = 2;
        }}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
        <span>Playback starts at 2x for a faster presentation demo.</span>
      </div>
    </article>
  );
}

function ScreenshotCard({ title, text, image, type = 'phone' }) {
  return (
    <article className={`screenshotCard ${type}`}>
      <div className="screenshotFrame">
        <img src={image} alt={`${title} screenshot`} />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export default function App() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home" aria-label="MediApp home">
          <span className="logoMark">
            <img src={mediAppLogo} alt="" />
          </span>
          <span>MediApp</span>
        </a>
        <div className="navLinks" aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </div>
        <a className="navCta" href="#download">
          <Download size={17} />
          Download
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="heroCopy">
          <div className="eyebrow">
            <Store size={17} />
            Designed for Shakeel Pharmacy, Skardu
          </div>
          <div className="heroLogo">
            <img src={mediAppLogo} alt="MediApp logo" />
            <span>A smart medical store app</span>
          </div>
          <h1>Your Trusted Online Medical Store in Skardu</h1>
          <p className="heroLead">
            Order medicines, medical kits, health devices, skincare and dental care products directly
            from your mobile with fast delivery and easy checkout.
          </p>
          <div className="heroActions">
            <a className="button primary" href="#download">
              <Download size={20} />
              Download App
            </a>
            <a className="button secondary" href="#features">
              <ChevronRight size={20} />
              Explore Features
            </a>
          </div>
          <div className="techStrip" aria-label="MediApp technologies">
            <span>React Native App</span>
            <span>Node.js / Express</span>
            <span>MongoDB</span>
            <span>Admin Web Panel</span>
          </div>
        </div>
        <div className="heroVisual" aria-label="MediApp mobile app preview">
          <img src={heroImage} alt="MediApp mobile screens for online medicine ordering" />
        </div>
      </section>

      <section className="highlightBand" aria-label="MediApp highlights">
        {highlights.map((item) => (
          <IconCard key={item.title} {...item} />
        ))}
      </section>

      <section className="demoSection">
        <SectionHeader
          kicker="Real Demo Preview"
          title="Watch the actual MediApp mobile app and admin panel in action."
          text="Real screens and short demo videos from the MediApp mobile app and the pharmacy admin panel."
        />
        <div className="videoGrid">
          {demoVideos.map((video) => (
            <VideoCard key={video.title} {...video} />
          ))}
        </div>
      </section>

      <section className="section" id="features">
        <SectionHeader
          kicker="MediApp Features"
          title="Everything needed for pharmacy ordering and management."
          text="Built around real online medicine purchase workflows for Shakeel Pharmacy customers and admins."
        />
        <div className="featureGrid">
          {features.map(([title, text, Icon]) => (
            <IconCard key={title} title={title} text={text} icon={Icon} />
          ))}
        </div>
      </section>

      <section className="processSection" id="how-it-works">
        <SectionHeader
          kicker="How It Works"
          title="A simple ordering flow for customers in Skardu."
        />
        <div className="stepsGrid">
          {steps.map(([number, title, text]) => (
            <article className="stepCard" key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section categories">
        <SectionHeader
          kicker="Product Categories"
          title="Organized pharmacy shopping from one mobile app."
        />
        <div className="categoryGrid">
          {categories.map(([title, text, Icon]) => (
            <IconCard key={title} title={title} text={text} icon={Icon} />
          ))}
        </div>
      </section>

      <section className="screensSection" id="screens">
        <SectionHeader
          kicker="App Screens Preview"
          title="Real screenshots from the MediApp mobile demo."
          text="These screen captures show the actual React Native app flow, from launch and account setup to medicine ordering, profile settings, and chatbot support."
        />
        <div className="screensGrid">
          {screens.map(([title, text, image]) => (
            <ScreenshotCard key={title} title={title} text={text} image={image} />
          ))}
        </div>
      </section>

      <section className="deliverySection">
        <div className="deliveryCopy">
          <span className="sectionKicker">Delivery and Payment</span>
          <h2>Local delivery options built for Skardu customers.</h2>
          <p>
            MediApp keeps ordering transparent with visible delivery charges, estimated time, and
            payment choices before confirmation.
          </p>
        </div>
        <div className="deliveryCards">
          <IconCard icon={MapPin} title="Service Area" text="Delivery service is focused on Skardu through Shakeel Pharmacy." />
          <IconCard icon={Truck} title="Standard Delivery" text="Rs. 200 delivery charge with estimated 6-8 hours delivery time." />
          <IconCard icon={PackageCheck} title="Fast Delivery" text="Rs. 300 delivery charge with estimated 1-2 hours delivery time." />
          <IconCard icon={Banknote} title="Payment Methods" text="Cash on Delivery and EasyPaisa payment support for flexible checkout." />
        </div>
      </section>

      <section className="adminSection">
        <div className="adminCopy">
          <span className="sectionKicker">Admin Panel</span>
          <h2>More than an app: a complete pharmacy management workflow.</h2>
          <p>
            MediApp also includes a web admin panel where Shakeel Pharmacy can manage medicines,
            categories, users, orders, stock updates, and dashboard statistics.
          </p>
          <div className="adminContact">
            <strong>Need admin panel access?</strong>
            <span>Contact the MediApp team for admin panel demo, credentials, or pharmacy setup.</span>
            <a href="mailto:team.mediapp@gmail.com">team.mediapp@gmail.com</a>
          </div>
          <div className="adminList">
            {adminItems.map((item) => (
              <div key={item}>
                <Check size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="adminPreviewGrid">
          {adminScreens.map(([title, text, image]) => (
            <ScreenshotCard key={title} title={title} text={text} image={image} type="desktop" />
          ))}
        </div>
      </section>

      <section className="section chooseSection">
        <SectionHeader
          kicker="Why Choose MediApp"
          title="Designed for local pharmacy needs, not a generic marketplace."
        />
        <div className="reasonGrid">
          {reasons.map((reason) => (
            <div className="reasonItem" key={reason}>
              <Check size={18} />
              <span>{reason}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section faq" id="faq">
        <SectionHeader
          kicker="FAQ"
          title="Questions users may ask before installing MediApp."
        />
        <div className="faqGrid">
          {faqs.map(([question, answer]) => (
            <article key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="finalCta" id="download">
        <TabletSmartphone size={40} />
        <h2>Install MediApp and order your medicines with ease.</h2>
        <p>
          A professional final year project website for the MediApp React Native mobile app,
          Node.js/Express backend, MongoDB database, and admin web panel.
        </p>
        <div className="downloadButtons">
          <a className="storeButton apk" href={apkDownloadUrl}>
            <Smartphone size={20} />
            <span><small>Direct install</small>Download APK</span>
          </a>
          <a className="storeButton play disabledLink" href="#" aria-disabled="true">
            <Play size={20} fill="currentColor" />
            <span><small>Coming soon</small>Google Play</span>
          </a>
          <a className="storeButton apple disabledLink" href="#" aria-disabled="true">
            <Apple size={21} />
            <span><small>Coming soon</small>App Store</span>
          </a>
        </div>
      </section>

      <footer>
        <div className="footerBrand">
          <a className="brand" href="#home">
            <span className="logoMark">
              <img src={mediAppLogo} alt="" />
            </span>
            <span>MediApp</span>
          </a>
          <p>Online medicine ordering and pharmacy management for Shakeel Pharmacy, Skardu.</p>
        </div>
        <div className="footerLinks">
          <strong>Quick Links</strong>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#screens">Screens</a>
          <a href="#download">Download</a>
        </div>
        <div className="footerLinks">
          <strong>Contact</strong>
          <span>Shakeel Pharmacy, Skardu</span>
          <a href="mailto:team.mediapp@gmail.com">team.mediapp@gmail.com</a>
        </div>
        <div className="copyright">
          &copy; 2026 MediApp. Final Year Project by Aqeel Ahmed and Johar Ali.
        </div>
      </footer>
    </main>
  );
}
