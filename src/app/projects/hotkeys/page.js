import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Cpu, Laptop, Terminal, Sparkles, RefreshCw } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import GithubIcon from '../../../components/GithubIcon';
import ArchitectureDiagram from '../../../components/ArchitectureDiagram';

export default function HotkeysProject() {
  return (
    <>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <Navbar />

      <main style={{ paddingTop: '120px', minHeight: '100vh' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <Link href="/#projects" className="back-btn">
            <ArrowLeft size={18} /> Back to Portfolio
          </Link>

          <div className="glass-card hypr-border" style={{ padding: '3rem 2rem' }}>
            <div className="project-detail-header">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span className="project-detail-type">2024 – Present // Cross-Platform Desktop App &amp; System Utility</span>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.75rem',
                  padding: '0.2rem 0.65rem',
                  borderRadius: '999px',
                  background: 'rgba(90, 247, 142, 0.12)',
                  border: '1px solid rgba(90, 247, 142, 0.35)',
                  color: '#5af78e',
                  fontWeight: 600
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#5af78e', display: 'inline-block' }}></span>
                  Actively Maintained
                </span>
              </div>
              
              <h1 className="project-detail-title">Hotkeys</h1>

              <div className="tech-stack">
                <span className="tech-badge">Rust</span>
                <span className="tech-badge">egui / eframe</span>
                <span className="tech-badge">Win32 API</span>
                <span className="tech-badge">macOS Quartz / Carbon</span>
                <span className="tech-badge">IPC Daemon</span>
                <span className="tech-badge">TOML</span>
                <span className="tech-badge">GitHub Actions CI/CD</span>
              </div>
            </div>

            <div className="project-content">
              <h3 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.4rem' }}>Overview</h3>
              <p style={{ color: 'var(--text-color)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
                <strong>Hotkeys</strong> is a high-performance, cross-platform desktop application and system utility completely rewritten in <strong>Rust</strong>. It allows users to map global keyboard shortcuts (combinations of <code>Ctrl</code>, <code>Alt</code>, <code>Shift</code>, and <code>Win</code>/<code>Cmd</code>) to custom key combinations, media controls, and system actions across <strong>Windows</strong> and <strong>macOS</strong>.
              </p>

              <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '1rem', fontSize: '1.3rem' }}>Evolution: From C++ Script to Modern Rust Architecture</h3>
              <p style={{ color: 'var(--text-color)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
                The project originally originated in 2024 as a lightweight C++ script created to solve a personal frustration: compact 60% and 65% mechanical keyboards lack dedicated function keys and media controls, forcing constant context switching to on-screen keyboards.
                <br /><br />
                In 2026, I completely redesigned and remade <code>Hotkeys</code> from the ground up in <strong>Rust</strong>, upgrading it into a production-grade, actively maintained desktop product with an immediate-mode GUI, a decoupled headless background daemon, and cross-platform native OS integration.
              </p>

              <h3 style={{ color: 'var(--accent-magenta)', marginBottom: '1rem', fontSize: '1.3rem' }}>Engineering &amp; Architectural Highlights</h3>
              <div style={{ color: 'var(--text-color)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
                • <strong>Headless Daemon &amp; IPC Separation:</strong> On Windows, Hotkeys runs as a silent, headless background daemon with an on-demand child GUI process communicating over Inter-Process Communication (IPC). This ensures ~0% idle CPU usage and an ultra-lean memory footprint without sacrificing instant GUI launch speeds.<br />
                • <strong>Native OS Event Interception &amp; Injection:</strong>
                <ul style={{ marginLeft: '1.5rem', marginTop: '0.4rem', marginBottom: '0.4rem' }}>
                  <li><strong>Windows:</strong> Hooks into native Win32 <code>RegisterHotKey</code> and synthetic <code>SendInput</code> APIs via <code>windows-sys</code> with zero third-party drivers.</li>
                  <li><strong>macOS:</strong> Uses Carbon <code>RegisterEventHotKey</code> for global shortcut capture and Quartz <code>CGEventPost</code> / AppleScript for synthetic keystroke and media event dispatch.</li>
                </ul>
                • <strong>Interactive Keybind GUI (<code>egui</code> / <code>eframe</code>):</strong> Hardware-accelerated UI supporting click-to-record keypress capture, live conflict detection across duplicate triggers, a one-click output injection test runner, and a dedicated selector for keys not physically present on compact keyboards (<code>Media Play/Pause</code>, <code>Volume Up/Down/Mute</code>, <code>F13</code>–<code>F24</code>).<br />
                • <strong>System Tray &amp; Background Minimization:</strong> Closes seamlessly into the system tray/dock so shortcut rules continue evaluating uninterrupted.<br />
                • <strong>Automated CI/CD Release Matrix:</strong> Multi-platform GitHub Actions workflows lint (<code>cargo clippy</code>), test (<code>cargo test</code>), and automatically compile release binaries for Windows and macOS.
              </div>
            </div>

            <ArchitectureDiagram projectId="hotkeys" />

            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              <a href="https://github.com/Abdul-Malik-0404/Hotkeys" target="_blank" rel="noopener noreferrer" className="action-btn" style={{ textDecoration: 'none' }}>
                <GithubIcon size={20} /> View Repository on GitHub
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}