import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Wallet,
  ShieldCheck,
  ChartNoAxesCombined,
  Target,
  CheckCircle2
} from 'lucide-react'

export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <Link to="/" className="brand-row">
          <span className="brand-mark"><Wallet size={20} /></span>
          <b>Expense<span className="brand-light">Flow</span></b>
        </Link>

        <div className="hidden md:flex gap-8 text-sm text-slate-600">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="flex gap-2">
          <Link className="btn btn-ghost" to="/login">Login</Link>
          <Link className="btn btn-primary" to="/register">Get Started</Link>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> YOUR MONEY, IN FOCUS
          </span>

          <h1>Make every rupee <span>count.</span></h1>

          <p className="hero-description">
            A simpler way to track spending, build better habits,
            and feel confident about your finances.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/register" className="btn btn-primary btn-large">
              Start tracking free <ArrowRight size={17} />
            </Link>
            <a href="#features" className="btn btn-outline btn-large">
              Explore features
            </a>
          </div>

          <div className="flex flex-wrap gap-5 mt-8 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-500" />
              Easy to use
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-500" />
              Clear insights
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-500" />
              Your data, your way
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="mock-dashboard">
            <div className="flex justify-between items-center">
              <div>
                <p className="muted text-xs">Total balance</p>
                <h2 className="text-3xl font-bold mt-1">₹45,000</h2>
              </div>
              <span className="mock-badge">+12.8%</span>
            </div>

            <div className="mock-stats">
              <div>
                <span className="mock-dot green" />Income
                <strong>₹60,000</strong>
              </div>
              <div>
                <span className="mock-dot red" />Expenses
                <strong>₹15,000</strong>
              </div>
            </div>

            <div className="mock-chart">
              <div className="mock-bars">
                {[40,65,48,82,58,92,70,78,54,88,62,96].map((h,i) => (
                  <i key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="flex justify-between muted text-xs mt-3">
                <span>Jan</span>
                <span>Apr</span>
                <span>Aug</span>
                <span>Dec</span>
              </div>
            </div>

            <div className="mock-transaction">
              <span className="mock-transaction-icon">↗</span>
              <div>
                <b>Grocery shopping</b>
                <small>Food · Today</small>
              </div>
              <strong>−₹2,000</strong>
            </div>

            <div className="mock-transaction">
              <span className="mock-transaction-icon income">↙</span>
              <div>
                <b>Monthly salary</b>
                <small>Income · Yesterday</small>
              </div>
              <strong className="income-text">+₹40,000</strong>
            </div>
          </div>

          <div className="float-note">
            <span className="float-check">✓</span>
            <div>
              <b>Budget on track</b>
              <small>You've saved 24% this month</small>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="landing-section">
        <div className="section-heading">
          <span className="eyebrow">BUILT FOR CLARITY</span>
          <h2>Everything you need to manage money</h2>
          <p>
            Simple tools that turn everyday transactions into useful
            financial insights.
          </p>
        </div>

        <div className="feature-grid">
          <Feature
            icon={ChartNoAxesCombined}
            title="See the full picture"
            text="Understand income, expenses, and trends with clear visual reports."
          />
          <Feature
            icon={Target}
            title="Build better budgets"
            text="Set spending limits and keep an eye on your progress."
          />
          <Feature
            icon={ShieldCheck}
            title="Stay organized"
            text="Keep transactions and categories neatly in one place."
          />
        </div>
      </section>

      <section id="about" className="about-section">
        <div>
          <span className="eyebrow">ABOUT EXPENSEFLOW</span>
          <h2>Good financial habits start with awareness.</h2>
          <p>
            ExpenseFlow helps you understand where your money goes,
            celebrate progress, and make thoughtful choices without
            complicated spreadsheets.
          </p>
        </div>

        <div className="about-highlight">
          <Wallet size={28} />
          <h3>Less guesswork.<br />More confidence.</h3>
          <p>One clear view of your financial life.</p>
        </div>
      </section>

      <footer id="contact" className="landing-footer">
        <div className="brand-row">
          <span className="brand-mark"><Wallet size={19} /></span>
          <b>ExpenseFlow</b>
        </div>
        <p>Make every rupee count.</p>

        <div className="flex gap-5 text-sm">
          <a href="mailto:hello@expenseflow.demo">Contact</a>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <small>
          © {new Date().getFullYear()} ExpenseFlow. Built for smarter money habits.
        </small>
      </footer>
    </div>
  )
}

function Feature({ icon: Icon, title, text }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">
        <Icon size={22} />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}