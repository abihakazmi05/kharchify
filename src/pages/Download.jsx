
import {
  Smartphone,
  ShieldCheck,
  Download as DownloadIcon,
} from "lucide-react";

export default function Download({ data }) {
  return (
    <main className="page-wrap download-page">
      <span className="new-eyebrow">ANDROID APP</span>

      <h1 className="page-title">Download Kharchify by lazybach</h1>

      <p className="page-sub">
        Download the app on your Android phone. Follow the installation
        steps below to get started.
      </p>

      {/* APK Download */}
      <section className="dl-card download-main">
        <div className="download-icon">
          <Smartphone size={30} />
        </div>

        <h2>Kharchify for Android</h2>

        <p>
          Get the latest version of the Kharchify Android application.
        </p>

        <a
          href="https://kharchify.in/downloads/mandi_trading.apk"
          className="new-primary dl-btn"
          download
        >
          <DownloadIcon size={18} />
          Download Production APK
        </a>

        <div className="download-meta">
          <span>Target OS: Android 8.0 - 15.0</span>
          <span>
            Release: <b>v2.0.1</b> (Build 4) · 12.8 MB
          </span>
        </div>
      </section>

      {/* Requirements */}
      <section className="dl-card needs">
        <h2>
          <Smartphone size={20} />
          What You Need
        </h2>

        <ul>
          <li>Android OS 8.0 (Oreo) or higher</li>
          <li>Minimum 2 GB RAM (4 GB recommended for large yards)</li>
          <li>100 MB free internal storage for SQLite database</li>
          <li>Bluetooth 4.0+ for thermal printer & weighing scale</li>
        </ul>
      </section>

      {/* Security Details */}
      <section className="dl-card security-card">
        <h2>
          <ShieldCheck size={20} />
          Security & Package Details
        </h2>

        <ul>
          <li><b>Package:</b> com.manditrading.app</li>
          <li><b>Signing:</b> Google Play & EC2 verified release key</li>
          <li><b>Database:</b> Embedded SQLite with AES encrypted sync</li>
          <li><b>Languages:</b> 40 Regional & Global Dialects</li>
        </ul>
      </section>

      {/* Installation Steps */}
      <section className="installation-section">
        <h2 className="dl-heading">
          How to Install on Android Devices
        </h2>

        <div className="dl-steps">
          <div className="dl-step">
            <span className="dl-num">01</span>
            <h3>Download APK</h3>
            <p>
              Tap the Download button above from your Android phone
              to download the APK file.
            </p>
          </div>

          <div className="dl-step">
            <span className="dl-num">02</span>
            <h3>Allow Unknown Apps</h3>
            <p>
              When prompted by Android Security, tap Settings and
              enable "Allow installs from this source" for Chrome or Files.
            </p>
          </div>

          <div className="dl-step">
            <span className="dl-num">03</span>
            <h3>Explore Demo or Login</h3>
            <p>
              Open Kharchify by lazybach. Tap Try Demo to instantly
              test bills with sample potato/onion lots, or enter your license key.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
