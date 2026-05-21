import React, { useState, useRef, useCallback } from "react";
import "./App.css";

const I = {
  check:(p={})=><svg width={p.size||20} height={p.size||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={p.sw||2.6} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  shield:(p={})=><svg width={p.size||20} height={p.size||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  back:(p={})=><svg width={p.size||18} height={p.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
  x:(p={})=><svg width={p.size||18} height={p.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  arrowRight:(p={})=><svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  download:(p={})=><svg width={p.size||15} height={p.size||15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  home:()=><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  doc:()=><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  chat:()=><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  bell:()=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  user:()=><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  help:()=><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  info:()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  search:()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
};

/* TOPNAV — simpler, more brand-forward */
function TopNav({ active="fees", onGo, showToast, flow=false }){
  const links = [
    {k:"fees", t:"Fees"},
    {k:"feeguard", t:"FeeGuard"},
    {k:"loans", t:"Loans"},
    {k:"rewards", t:"Rewards"},
  ];
  return (
    <div className={"topnav"+(flow ? " flow-nav" : "")}>
      <div className="brand" onClick={()=>onGo && onGo("success")}>
        <div className="mark">GQ</div>
        <div className="nm">GrayQuest</div>
      </div>
      <div className="nav-links">
        {links.map(l=>(
          <a key={l.k} className={active===l.k?"active":""} onClick={()=>{
            if(l.k==="feeguard" && onGo) onGo("dash");
            else if(l.k==="fees" && onGo) onGo("success");
            else showToast && showToast(`${l.t} is coming soon.`, "info");
          }}>{l.t}</a>
        ))}
      </div>
      <div className="nav-spacer" />
      <div className="nav-right">
        <a className="helplink" href="#" onClick={e=>{e.preventDefault(); showToast && showToast("Support is available from Claims & support.", "action");}}>Support</a>
        <button className="iconbtn" aria-label="Notifications" onClick={()=>showToast && showToast("No new notifications.", "info")}><I.bell /></button>
        <div className="avatar">RS</div>
      </div>
    </div>
  );
}

/* SUB-NAV with breadcrumb + step indicator */
function SubNav({ crumbs=[], step=null, compactStep=false, compactTotal=4, compactLabel=null }){
  return (
    <div className={"subnav"+(!step ? " no-step" : "")}>
      <div className="crumb">
        {crumbs.map((c,i)=>(
          <React.Fragment key={i}>
            {i>0 && <span className="sep">/</span>}
            <span className={i===crumbs.length-1?"here":""}>{c}</span>
          </React.Fragment>
        ))}
      </div>
      <div className="subnav-spacer" />
      {step && <StepIndicator current={step} compact={compactStep} compactTotal={compactTotal} compactLabel={compactLabel} />}
    </div>
  );
}

function StepIndicator({ current, compact=false, compactTotal=7, compactLabel=null }){
  const steps = ["Intro","How","Pricing","Details","Nominee","Review","Confirm"];
  const currentLabel = compactLabel || steps[current - 1] || "";
  if(compact){
    return (
      <div className="steps steps-simple" aria-label={`Step ${current} of ${compactTotal}: ${currentLabel}`}>
        <span>Step {current} of {compactTotal}:</span>
        <strong>{currentLabel}</strong>
      </div>
    );
  }
  return (
    <div className="steps" aria-label={`Step ${current} of ${steps.length}`}>
      <div className="step-compact">
        <span>Step {current} of {steps.length}</span>
        <strong>{currentLabel}</strong>
      </div>
      {steps.map((s,i)=>{
        const n = i+1;
        const cls = n<current?"s done":n===current?"s cur":"s";
        return (
          <React.Fragment key={s}>
            <div className={cls}>
              <div className="dot">{n<current ? <I.check size={11} sw={3.4} /> : n}</div>
              <div className="lbl">{s}</div>
            </div>
            {i<steps.length-1 && <div className={"bar"+(n<current?" done":"")}></div>}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function Toast({ msg, show, variant="info" }){ return <div className={"toast "+variant+(show?" show":"")}>{msg}</div>; }

function DelightBurst({ active, variant="success" }){
  return active ? (
    <div className={"delight-burst "+variant} aria-hidden="true">
      <span></span><span></span><span></span><span></span>
    </div>
  ) : null;
}

/* =============================================
   1 — SUCCESS
============================================= */
function PageSuccess({ go, showToast }){
  return (
    <div className="app" data-screen-label="01 Payment Success">
      <TopNav active="fees" onGo={go} showToast={showToast} />
      <SubNav crumbs={["Fees","Payment","Receipt"]} />
      <div className="page page-fade">
        <div className="success-hero">
          <div className="hero-shimmer" aria-hidden="true"></div>
          <div className="inner">
            <div className="check success-pulse"><I.check size={32} sw={2.6} /></div>
            <DelightBurst active />
            <div className="success-copy">
              <h2>Payment Confirmed</h2>
              <div className="sub">₹1,85,000 paid to Delhi Public School</div>
            </div>
            <div className="right">
              <div className="lab">Transaction</div>
              <div className="id">GQ-TXN-2026-84729</div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="success-grid">
            <div className="card receipt-card stagger-in">
              <div className="receipt-head">
                <h2 className="section" style={{margin:0}}>Receipt</h2>
                <button className="btn secondary sm" onClick={()=>showToast("Receipt downloaded. A copy is ready for your records.", "success")}><I.download /> Download receipt</button>
              </div>
              <div className="row"><span className="k">Student</span><span className="v">Aarav Sharma</span></div>
              <div className="row desktop-receipt-row"><span className="k">Class</span><span className="v">VIII</span></div>
              <div className="row desktop-receipt-row"><span className="k">Term</span><span className="v">Term 1, 2026-27</span></div>
              <div className="row"><span className="k">School</span><span className="v">Delhi Public School</span></div>
              <div className="row"><span className="k">Amount</span><span className="v num">₹1,85,000</span></div>
              <div className="row desktop-receipt-row"><span className="k">Transaction ID</span><span className="v num">GQ-TXN-2026-84729</span></div>
              <div className="row desktop-receipt-row"><span className="k">Date</span><span className="v">May 20, 2026 · 9:41 AM</span></div>
              <div className="row desktop-receipt-row"><span className="k">Method</span><span className="v">UPI · HDFC ····3421</span></div>
            </div>

            <div className="checklist stagger-in delay-1">
              <div className="next-steps-head">
                <div className="label">Next steps</div>
              </div>
              <div className="cl-status-mobile"><I.check size={13} sw={3} /> Payment confirmed · Receipt ready</div>
              <div className="cl-step completed">
                <div className="cl-dot done"><I.check size={14} sw={2.8} /></div>
                <div className="cl-body">
                  <p className="cl-title done">Payment confirmed</p>
                  <p className="cl-sub">₹1,85,000 to Delhi Public School</p>
                </div>
              </div>
              <div className="cl-step completed">
                <div className="cl-dot done"><I.check size={14} sw={2.8} /></div>
                <div className="cl-body">
                  <p className="cl-title done">Receipt ready</p>
                  <p className="cl-sub">A copy is ready for your records.</p>
                </div>
              </div>
              <div className="fg-module">
                <div className="cl-step active">
                  <div className="cl-dot next"><I.shield size={20} /></div>
                  <div className="cl-body">
                    <p className="cl-title">Protect upcoming fees</p>
                    <p className="cl-sub">Add FeeGuard for Aarav's upcoming fees from <strong>₹95/month.</strong></p>
                    <p className="cl-note">Coverage is based on this year's fee amount.</p>
                  </div>
                </div>
                <div className="cl-cta">
                  <button className="btn primary" style={{width:"100%"}} onClick={()=>go("intro")}>Review and add FeeGuard</button>
                </div>
              </div>
            </div>

            <details className="mobile-receipt-details stagger-in delay-1">
              <summary>View full receipt details</summary>
              <div className="mobile-receipt-body">
                <div className="row"><span className="k">Student</span><span className="v">Aarav Sharma</span></div>
                <div className="row"><span className="k">Class</span><span className="v">VIII</span></div>
                <div className="row"><span className="k">Term</span><span className="v">Term 1, 2026-27</span></div>
                <div className="row"><span className="k">School</span><span className="v">Delhi Public School</span></div>
                <div className="row"><span className="k">Amount</span><span className="v num">₹1,85,000</span></div>
                <div className="row"><span className="k">Transaction ID</span><span className="v num">GQ-TXN-2026-84729</span></div>
                <div className="row"><span className="k">Date</span><span className="v">May 20, 2026 · 9:41 AM</span></div>
                <div className="row"><span className="k">Method</span><span className="v">UPI · HDFC ····3421</span></div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
function var_text(){ return "var(--body)"; }

/* =============================================
   2 — INTRO
============================================= */
function PageIntro({ go, showToast }){
  return (
    <div className="app page-fade" data-screen-label="02 FeeGuard Intro">
      <TopNav active="feeguard" onGo={go} showToast={showToast} flow />
      <SubNav crumbs={["FeeGuard","Get protected"]} step={1} compactStep compactLabel="Get protected" />
      <div className="page intro-page">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-copy">
              <div className="shield-tile"><I.shield size={28} /></div>
              <h1 className="display">Protect Aarav's next 12 months of school fees</h1>
              <p className="lede" style={{marginTop:18}}>
                You've completed this payment. Add FeeGuard to protect upcoming school fees if a covered life event affects your ability to pay.
              </p>
            </div>

            <div className="intro-card">
              <div className="personal-card">
                <div className="pc-head">
                  <div className="label" style={{color:"var(--indigo)"}}>Personalized for you</div>
                  <div className="school">Delhi Public School · Aarav Sharma, Class VIII</div>
                </div>
                <div className="pc-body">
                  <div className="label muted" style={{marginBottom:6}}>Coverage</div>
                  <div style={{display:"flex",alignItems:"baseline"}}>
                    <span className="price-amt num">₹1,85,000</span>
                  </div>
                  <div className="price-sub">covered for up to 12 months</div>
                  <div className="basis-chip">Based on Aarav's annual school fees</div>
                  <div className="anchor-row">
                    <span className="from">From</span>
                    <span className="amt num">₹95</span>
                    <span className="per">/month</span>
                  </div>
                </div>
              </div>
              <div className="intro-cta">
                <button className="btn primary lg" onClick={()=>go("pricing")}>Continue with FeeGuard <I.arrowRight size={15} /></button>
                <button className="btn subtle lg" onClick={()=>go("success")}>Skip for now</button>
              </div>
              <div className="trust-line">Secure. Quick. Paperless.</div>
              <div className="footer-note intro-footer-note">
                Underwritten by a licensed insurance partner.{" "}
                <a href="#" onClick={(e)=>{e.preventDefault();showToast("Key terms preview opened in this prototype.","info")}}>Key terms</a>
                {" "}and{" "}
                <a href="#" onClick={(e)=>{e.preventDefault();showToast("Exclusions preview opened in this prototype.","info")}}>exclusions</a>
                {" "}apply.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   3 — HOW
============================================= */
function PageHow({ go, showToast }){
  return (
    <div className="app page-fade" data-screen-label="03 How It Works">
      <TopNav active="feeguard" onGo={go} showToast={showToast} flow />
      <SubNav crumbs={["FeeGuard","How it works"]} step={2} />
      <div className="page">
        <div className="container">
          <h1 className="page-title">How FeeGuard Works</h1>
          <p className="lede">A clear picture of what's included, what happens on a claim, and what isn't covered.</p>

          <div className="how-grid">
            <div className="how-card">
              <div className="ic green"><I.check size={20} sw={2.8} /></div>
              <h4>What's covered</h4>
              <p>Critical illness (defined list of conditions), accidental permanent disability, and death.</p>
            </div>
            <div className="how-card">
              <div className="ic teal"><I.arrowRight size={20} /></div>
              <h4>What happens on a valid claim</h4>
              <p>GrayQuest pays your child's fees directly to the school. Your child stays enrolled.</p>
            </div>
            <div className="how-card">
              <div className="ic red"><I.x size={20} /></div>
              <h4>Not covered in this version</h4>
              <p>Job loss, temporary disability, voluntary resignation, or regular payment delays.</p>
            </div>
          </div>

          <div className="good-fit">
            <h5>Good fit if you:</h5>
            <div className="gf-item"><I.check size={18} sw={2.8} /><span>Are the primary fee payer for your child</span></div>
            <div className="gf-item"><I.check size={18} sw={2.8} /><span>See school fees as a major annual commitment</span></div>
            <div className="gf-item"><I.check size={18} sw={2.8} /><span>Want continuity if a serious life event happens</span></div>
          </div>

          <div className="action-bar">
            <button className="btn subtle lg" onClick={()=>go("intro")}><I.back /> Back</button>
            <div style={{display:"flex",gap:10}}>
              <button className="btn secondary lg" onClick={()=>showToast("Call scheduled — we'll call you within 24 hours.", "action")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.4 2.1L9 10.7a16 16 0 0 0 6.3 6.3l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"/></svg>
                Schedule a call
              </button>
              <button className="btn primary lg" onClick={()=>go("pricing")}>See pricing <I.arrowRight size={15} /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   4 — PRICING
============================================= */
function PagePricing({ go, plan, setPlan, showToast }){
  const choosePlan = (nextPlan) => {
    setPlan(nextPlan);
    showToast(nextPlan === "annual" ? "Annual plan selected. You save 10%." : "Monthly plan selected. You can cancel anytime.", "success");
  };
  return (
    <div className="app page-fade" data-screen-label="04 Pricing">
      <TopNav active="feeguard" onGo={go} showToast={showToast} flow />
      <SubNav crumbs={["FeeGuard","Pricing"]} step={3} />
      <div className="page">
        <div className="container">
          <h1 className="page-title">Choose your plan</h1>
          <p className="lede">Coverage: <b style={{color:"var(--text)"}}>₹1,85,000/year</b> for 12 months.</p>

          <div className="pricing-grid">
            <div className={"plan"+(plan==="monthly"?" selected selected-pulse":"")} onClick={()=>choosePlan("monthly")}>
              <div className="top-row">
                <div className="name">Monthly</div>
                <span className="tag" style={{background:"var(--indigo)",color:"#fff"}}>Recommended</span>
              </div>
              <div><span className="price num">₹95</span><span className="per">/month</span></div>
              <div className="desc">Pay each month alongside your fee EMI. Cancel anytime.</div>
              <div className="tick"><I.check size={13} sw={3} /></div>
            </div>
            <div className={"plan"+(plan==="annual"?" selected selected-pulse":"")} onClick={()=>choosePlan("annual")}>
              <div className="top-row">
                <div className="name">Annual</div>
                <span className="tag" style={{background:"var(--amber-soft)",color:"var(--amber)"}}>Save 10%</span>
              </div>
              <div><span className="price num">₹1,026</span><span className="per">/year</span></div>
              <div className="desc">One payment for full-year coverage. Best value.</div>
              <div className="tick"><I.check size={13} sw={3} /></div>
            </div>
          </div>

          <div className="emi">
            <div>
              <div className="lbl">Your current fee EMI</div>
              <div className="val num">₹15,417<span className="u">/mo</span></div>
            </div>
            <div>
              <div className="lbl">With FeeGuard</div>
              <div className="val num">₹15,512<span className="u">/mo</span></div>
            </div>
            <div className="foot">FeeGuard adds less than <b>1%</b> to your monthly commitment.</div>
          </div>

          <div className="action-bar">
            <button className="btn subtle lg" onClick={()=>go("how")}><I.back /> Back</button>
            <div style={{display:"flex",gap:10}}>
              <button className="btn secondary lg" onClick={()=>showToast("Call scheduled — we'll call you within 24 hours.", "action")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.4 2.1L9 10.7a16 16 0 0 0 6.3 6.3l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"/></svg>
                Schedule a call
              </button>
              <button className="btn primary lg" onClick={()=>go("details")}>Continue <I.arrowRight size={15} /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   5 — DETAILS
============================================= */
function PageDetails({ go, showToast }){
  const [name,setName] = useState("Rajesh Sharma");
  const [dob,setDob] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const formatDob = (value) => {
    if (!value) return "";
    const [year, month, day] = value.split("-");
    return `${day}/${month}/${year}`;
  };
  const isDobValid = Boolean(dob) && dob <= today;
  const canContinue = name.trim() && isDobValid;
  return (
    <div className="app page-fade" data-screen-label="05 Your Details">
      <TopNav active="feeguard" onGo={go} showToast={showToast} flow />
      <SubNav crumbs={["FeeGuard","Details"]} step={4} />
      <div className="page">
        <div className="container">
          <h1 className="page-title">Your details</h1>
          <p className="lede">We'll use this to set up your protection.</p>

          <div className="details-grid details-flow">
            <div className="card details-form-card">
              <h2 className="section">About you</h2>
              <div style={{display:"flex",flexDirection:"column",gap:14}}>
                <div className="field">
                  <label>Full name</label>
                  <input className="input" value={name} onChange={e=>setName(e.target.value)} />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label>Date of birth</label>
                    <input className="input date-input" type="date" value={dob} max={today} onInput={e=>setDob(e.target.value)} onChange={e=>setDob(e.target.value)} />
                    <div className={"field-note"+(dob && !isDobValid ? " error" : "")}>
                      {dob ? (isDobValid ? `Selected: ${formatDob(dob)}` : "Date of birth cannot be in the future.") : "Use the calendar picker to select your date."}
                    </div>
                  </div>
                  <div className="field">
                    <label>Phone</label>
                    <input className="input" value="+91 98765 43210" readOnly style={{background:"var(--bg)"}} />
                  </div>
                </div>
              </div>
            </div>

            <div className="card details-summary-card">
              <div className="label" style={{color:"var(--indigo)",marginBottom:6}}>Your protection</div>
              <div className="row"><span className="k">School</span><span className="v">Delhi Public School</span></div>
              <div className="row"><span className="k">Coverage</span><span className="v num">₹1,85,000/year</span></div>
              <div className="row"><span className="k">Duration</span><span className="v">12 months</span></div>
            </div>

            <div className="details-actions">
              <button className="btn primary lg" disabled={!canContinue} onClick={()=>canContinue && go("nominee")}>Continue <I.arrowRight size={15} /></button>
              <button className="btn subtle lg" onClick={()=>go("pricing")}><I.back /> Back</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   5b — NOMINEE
============================================= */
function PageNominee({ go, showToast }){
  const [nomName,setNomName] = useState("");
  const [nomRel,setNomRel] = useState("");
  const canContinue = nomName.trim() && nomRel;
  return (
    <div className="app page-fade" data-screen-label="05b Nominee">
      <TopNav active="feeguard" onGo={go} showToast={showToast} flow />
      <SubNav crumbs={["FeeGuard","Nominee"]} step={5} />
      <div className="page nominee-page">
        <div className="container narrow">
          <h1 className="page-title">Add a nominee</h1>
          <p className="lede">This person can make a claim on your behalf if needed.</p>

          <div className="card" style={{marginTop:24}}>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <div className="field">
                <label>Nominee full name <span className="required-mark">*</span></label>
                <input className="input" placeholder="e.g. Priya Sharma" value={nomName} onChange={e=>setNomName(e.target.value)} />
              </div>
              <div className="field">
                <label>Relationship <span className="required-mark">*</span></label>
                <select className="select" value={nomRel} onChange={e=>setNomRel(e.target.value)}>
                  <option value="">Select relationship</option>
                  <option>Spouse</option><option>Parent</option><option>Child</option><option>Sibling</option><option>Other</option>
                </select>
              </div>
            </div>
            <div style={{background:"var(--bg)",borderRadius:12,padding:"12px 14px",marginTop:18,display:"flex",gap:10,alignItems:"flex-start"}}>
              <I.info />
              <span style={{fontSize:13,color:"var(--body)",lineHeight:1.5}}>The nominee is the person authorized to initiate a claim and receive the benefit on your behalf.</span>
            </div>
            <div className="flow-actions">
              <button className="btn primary lg" disabled={!canContinue} onClick={()=>canContinue && go("consent")}>Continue <I.arrowRight size={15} /></button>
              <button className="btn subtle lg" onClick={()=>go("details")}><I.back /> Back</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   5c — REVIEW & CONSENT
============================================= */
function PageConsent({ go, plan, showToast }){
  const [consent,setConsent] = useState(false);
  return (
    <div className="app page-fade" data-screen-label="05c Review and Consent">
      <TopNav active="feeguard" onGo={go} showToast={showToast} flow />
      <SubNav crumbs={["FeeGuard","Review"]} step={6} />
      <div className="page review-page">
        <div className="container">
          <h1 className="page-title">Review and confirm</h1>

          <div className="review-grid">
            <div className="card review-plan-card">
              <h2 className="section">Review your FeeGuard plan</h2>
              <div className="row"><span className="k">Name</span><span className="v">Rajesh Sharma</span></div>
              <div className="row"><span className="k">Child</span><span className="v">Aarav Sharma</span></div>
              <div className="row"><span className="k">School</span><span className="v">Delhi Public School</span></div>
              <div className="row"><span className="k">Coverage</span><span className="v num">Up to ₹1,85,000</span></div>
              <div className="row"><span className="k">Duration</span><span className="v">12 months</span></div>
              <div className="row"><span className="k">Premium</span><span className="v num">₹95/month</span></div>
              <div className="row"><span className="k">Plan</span><span className="v">Monthly</span></div>
            </div>

            <div className="disclosure review-terms-card">
              <h5><I.info /> Key terms before you confirm</h5>
              <ul className="terms-list">
                <li><span>Product type:</span> Insurance-backed protection product</li>
                <li><span>Underwriter:</span> [Insurer Partner]</li>
                <li><span>Covers:</span> Death, accidental disability, critical illness</li>
                <li><span>Does not cover:</span> Job loss, temporary disability, voluntary resignation</li>
                <li><span>Claims:</span> Subject to insurer approval and policy terms</li>
              </ul>
            </div>

            <label className="consent-block" onClick={()=>setConsent(c=>!c)}>
              <span className={"check"+(consent?" checked":"")}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span>
                I agree to the{" "}
                <a href="#" onClick={e=>{e.preventDefault();e.stopPropagation();showToast("Terms & Conditions preview opened in this prototype.", "info");}}>Terms & Conditions</a>
                {" "}and{" "}
                <a href="#" onClick={e=>{e.preventDefault();e.stopPropagation();showToast("Privacy Policy preview opened in this prototype.", "info");}}>Privacy Policy</a>.
              </span>
            </label>

            <div className="flow-actions review-actions">
              <button className="btn primary lg" disabled={!consent} onClick={()=>consent && go("confirm")}>Confirm and protect Aarav</button>
              <button className="btn subtle lg" onClick={()=>go("nominee")}><I.back /> Back</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   6 — CONFIRMATION
============================================= */
function PageConfirm({ go, plan, showToast }){
  return (
    <div className="app page-fade" data-screen-label="06 Confirmation">
      <TopNav active="feeguard" onGo={go} showToast={showToast} flow />
      <SubNav crumbs={["FeeGuard","Confirmation"]} step={7} />
      <div className="page">
        <div className="container">
          <div className="conf-wrap">
            <div className="confirm-success-unit">
              <div className="shield-hero pop">
                <div className="s"><I.shield size={36} /></div>
                <div className="ovl"><I.check size={16} sw={3} /></div>
              </div>
              <DelightBurst active variant="protect" />
              <h1 className="display">Aarav's education is now protected.</h1>
              <p className="lede">FeeGuard is active for the next 12 months. We've sent a complete summary to your messaging app.</p>
              <p className="confirm-next-note">You can manage your policy, view documents, and start a claim from your FeeGuard dashboard.</p>
            </div>

            <div className="card blue-rail confirm-policy-card stagger-in delay-1">
              <div className="label" style={{color:"var(--indigo)",marginBottom:6}}>Your protection summary</div>
              <div className="row"><span className="k">Child</span><span className="v">Aarav Sharma</span></div>
              <div className="row"><span className="k">School</span><span className="v">Delhi Public School</span></div>
              <div className="row"><span className="k">Coverage</span><span className="v num">Up to ₹1,85,000</span></div>
              <div className="row"><span className="k">Duration</span><span className="v">12 months</span></div>
              <div className="row"><span className="k">Premium</span><span className="v num">₹95/month</span></div>
              <div className="row"><span className="k">Policy</span><span className="v num">FG-2026-48291</span></div>
              <div className="row"><span className="k">Period</span><span className="v">Jun 2026 – May 2027</span></div>
              <div className="row"><span className="k">Status</span><span className="v" style={{color:"var(--green)",display:"inline-flex",alignItems:"center",gap:6}}><span style={{width:8,height:8,borderRadius:4,background:"var(--green)"}}></span>Active</span></div>
              <div className="message-confirm-row">
                <span>Confirmation sent to your messaging app</span>
                <a onClick={()=>{showToast("Message preview ready.", "action"); go("chat");}}>View message confirmation →</a>
              </div>
            </div>

            <div className="confirm-buttons">
              <button className="btn primary lg" onClick={()=>go("dash")}>View FeeGuard dashboard <I.arrowRight size={15} /></button>
              <button className="btn secondary lg" onClick={()=>go("success")}>Back to fees</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   7 — DASHBOARD
============================================= */
function DashSide({ active, go }){
  const item = (k,label,icon,target) => (
    <a className={active===k?"active":""} onClick={()=>target && go(target)}>{icon}<span>{label}</span></a>
  );
  return (
    <div className="side">
      <div className="grp-label">FeeGuard</div>
      {item("overview","Overview",<I.home />, "dash")}
      {item("policy","Policy details",<I.doc />, "policy")}
      {item("claims","Claims & support",<I.help />, "claims")}
      {item("messages","Messages",<I.chat />, "chat")}
      <div className="grp-label">Lifecycle</div>
      {item("renew","Renewal nudge",<I.bell />, "renew")}
    </div>
  );
}

function PageDash({ go, plan, showToast }){
  const premium = plan==="annual" ? "₹1,026/year" : "₹95/month";
  return (
    <div className="app page-fade" data-screen-label="07 Dashboard">
      <TopNav active="feeguard" onGo={go} showToast={showToast} />
      <div style={{flex:1,minHeight:0,background:"#fff"}}>
        <div className="dash-grid" style={{height:"100%"}}>
          <DashSide active="overview" go={go} />
          <div className="dash-main">
            <div className="dash-head">
              <div>
                <h1>FeeGuard</h1>
                <p className="muted" style={{margin:"6px 0 0",fontSize:13.5}}>Policy FG-2026-48291 · Jun 2026 – May 2027</p>
              </div>
              <span className="status-pill"><span className="dot"></span> Active</span>
            </div>

            <div className="dash-cards">
              <div className="card blue-rail">
                <h2 className="section">Your coverage</h2>
                <div className="row"><span className="k">Child</span><span className="v">Aarav Sharma</span></div>
                <div className="row"><span className="k">School</span><span className="v">Delhi Public School</span></div>
                <div className="row"><span className="k">Coverage</span><span className="v num">₹1,85,000/year</span></div>
                <div className="row"><span className="k">Premium</span><span className="v num">{premium}</span></div>
                <div className="row"><span className="k">Period</span><span className="v">Jun 2026 – May 2027</span></div>
                <div className="row"><span className="k">Next renewal</span><span className="v">30 days before next fee payment</span></div>

                <div className="stat-grid">
                  <div className="stat">
                    <div className="lbl">Days protected</div>
                    <div className="v num">152</div>
                    <div className="sub">of 365</div>
                  </div>
                  <div className="stat">
                    <div className="lbl">Premium paid</div>
                    <div className="v num">₹475</div>
                    <div className="sub">5 of 12 months</div>
                  </div>
                </div>
              </div>

              <div style={{display:"flex",flexDirection:"column",gap:14}}>
                <div className="card tight">
                  <h2 className="section">Quick actions</h2>
                  <div className="quick-actions">
                    <button className="btn secondary block" onClick={()=>go("policy")}>View policy details</button>
                    <button className="btn secondary block" onClick={()=>go("claims")}>Get help</button>
                    <button className="btn primary block" onClick={()=>go("claims")}>Start a claim</button>
                  </div>
                </div>
                <div className="card tight" style={{background:"var(--indigo-wash)",border:"1px solid var(--indigo-soft)"}}>
                  <div className="label" style={{color:"var(--indigo-deep)",marginBottom:8}}>Lifecycle previews</div>
                  <div style={{display:"flex",flexDirection:"column",gap:6}}>
                    <a onClick={()=>go("chat")} style={{fontSize:13.5,color:"var(--indigo-deep)",fontWeight:600,cursor:"pointer"}}>→ Confirmation message</a>
                    <a onClick={()=>go("renew")} style={{fontSize:13.5,color:"var(--indigo-deep)",fontWeight:600,cursor:"pointer"}}>→ Renewal nudge</a>
                  </div>
                </div>
                <p style={{fontSize:12.5,color:"var(--muted)",lineHeight:1.55,margin:0,padding:"0 4px"}}>FeeGuard is part of GrayQuest. Your policy is managed within your GQ account.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   7a — POLICY
============================================= */
function PagePolicy({ go, showToast }){
  return (
    <div className="app page-fade" data-screen-label="07a Policy Details">
      <TopNav active="feeguard" onGo={go} showToast={showToast} />
      <div style={{flex:1,minHeight:0,background:"#fff"}}>
        <div className="dash-grid" style={{height:"100%"}}>
          <DashSide active="policy" go={go} />
          <div className="dash-main">
            <div className="dash-head">
              <div>
                <h1>Policy details</h1>
                <p className="muted" style={{margin:"6px 0 0",fontSize:13.5}}>FG-2026-48291</p>
              </div>
              <button className="btn subtle sm" onClick={()=>go("dash")}><I.back /> Back to dashboard</button>
            </div>
            <div className="policy-grid">
              <div className="card">
                <h2 className="section">Policy</h2>
                <div className="row"><span className="k">Policy number</span><span className="v num">FG-2026-48291</span></div>
                <div className="row"><span className="k">Insurer</span><span className="v">[Insurer Partner Name]</span></div>
                <div className="row"><span className="k">Sum assured</span><span className="v num">₹1,85,000</span></div>
                <div className="row"><span className="k">Tenure</span><span className="v">12 months</span></div>
                <div className="row"><span className="k">Period</span><span className="v">Jun 2026 – May 2027</span></div>
                <div className="row"><span className="k">Beneficiary</span><span className="v">Delhi Public School</span></div>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:14}}>
                <div className="card">
                  <h2 className="section">Covered events</h2>
                  <ul style={{margin:0,padding:"0 0 0 18px",fontSize:13.5,color:"var(--body)",lineHeight:1.75}}>
                    <li>Critical illness (defined list)</li>
                    <li>Accidental permanent disability</li>
                    <li>Death</li>
                  </ul>
                </div>
                <div className="card">
                  <h2 className="section">Exclusions</h2>
                  <ul style={{margin:0,padding:"0 0 0 18px",fontSize:13.5,color:"var(--body)",lineHeight:1.75}}>
                    <li>Job loss</li>
                    <li>Temporary disability</li>
                    <li>Voluntary resignation</li>
                    <li>Regular payment delays</li>
                  </ul>
                </div>
              </div>
            </div>
            <p className="muted" style={{fontSize:12.5,marginTop:16}}>Underwritten by a licensed insurance partner.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   9 — CLAIMS
============================================= */
function PageClaims({ go, showToast }){
  const steps = [
    {n:1, c:"teal", t:"Contact GrayQuest support", b:"Call, message us, or use the app. We'll guide you."},
    {n:2, c:"teal", t:"Upload required documents", b:"Critical illness: medical certificate. Disability: medical board certificate. Death: death certificate + nominee ID."},
    {n:3, c:"teal", t:"Insurer reviews the claim", b:"Target: decision within 7 to 10 working days. GrayQuest tracks progress and escalates if delayed."},
    {n:4, c:"green", t:"Fees paid directly to school", b:"On approval, GrayQuest pays your child's fees to the institution. Your child stays enrolled."},
    {n:5, c:"green", t:"You receive confirmation", b:"Message confirmation with claim status. GQ follows up at 30 days."},
  ];
  return (
    <div className="app page-fade" data-screen-label="09 Claims Support">
      <TopNav active="feeguard" onGo={go} showToast={showToast} />
      <div style={{flex:1,minHeight:0,background:"#fff"}}>
        <div className="dash-grid" style={{height:"100%"}}>
          <DashSide active="claims" go={go} />
          <div className="dash-main">
            <div className="dash-head">
              <div>
                <h1>Need to make a claim?</h1>
                <p className="muted" style={{margin:"6px 0 0",fontSize:14}}>We're here to help. Here's what happens.</p>
              </div>
              <button className="btn subtle sm" onClick={()=>go("dash")}><I.back /> Back to dashboard</button>
            </div>

            <div className="timeline">
              {steps.map((s,i)=>(
                <div className={"tl-step"+(s.c==="green"?" green":"")} key={s.n}>
                  <div className="head">
                    <div className="num">{s.n}</div>
                    {i<steps.length-1 && <div className="line"></div>}
                  </div>
                  <div className="tl-body">
                    <h4>{s.t}</h4>
                    <p>{s.b}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="claim-actions">
              <button className="btn primary lg" onClick={()=>showToast("Claim flow started. A GQ agent will reach out shortly.", "success")}>Start a claim</button>
              <button className="btn secondary lg" onClick={()=>showToast("Document checklist sent to your registered phone.", "action")}>View required documents</button>
              <button className="btn secondary lg" onClick={()=>showToast("Support line copied: 1800-XXX-XXXX", "info")}>Call support: 1800-XXX-XXXX</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   8 / 10 — CHAT (simplified, single-thread preview)
============================================= */
function PageChat({ go, variant="confirm", showToast }){
  const isConfirm = variant === "confirm";
  return (
    <div className="app page-fade" data-screen-label={isConfirm ? "08 Message Confirmation" : "10 Renewal Nudge"}>
      <TopNav active="feeguard" onGo={go} showToast={showToast} />
      <div style={{flex:1,minHeight:0,background:"#fff"}}>
        <div className="dash-grid" style={{height:"100%"}}>
          <DashSide active={isConfirm ? "messages" : "renew"} go={go} />
          <div className="chat-wrap">
            <div style={{maxWidth:560,margin:"0 auto 14px"}}>
              <div className="pre-chip">
                {isConfirm ? "Confirmation message" : "Renewal nudge — sent 30 days before next fee payment"}
              </div>
              <h2 style={{margin:0,fontSize:18,fontWeight:600}}>{isConfirm ? "What you'll receive after purchase" : "What we'll send 30 days before renewal"}</h2>
              <p className="muted" style={{margin:"4px 0 0",fontSize:13.5}}>Preview of the message sent to your registered phone number.</p>
            </div>

            <div className="chat-preview">
              <div className="chat-head-bar">
                <div className="av">GQ</div>
                <div>
                  <div className="nm">GrayQuest <span className="verified"><I.check size={8} sw={4} /></span></div>
                  <div className="sub">business · online</div>
                </div>
              </div>
              <div className="chat-body">
                <div className="day-sep"><span>Today</span></div>
                {isConfirm ? (
                  <div className="bubble">
                    <div className="tail"></div>
                    <h5>FeeGuard Confirmation</h5>
                    <div style={{marginBottom:8}}>Your child's education is now protected.</div>
                    <div style={{marginBottom:8}}>
                      Child: <b>Aarav Sharma</b>{"\n"}
                      School: <b>Delhi Public School</b>{"\n"}
                      Coverage: <b>₹1,85,000/year for 12 months</b>{"\n"}
                      Premium: <b>₹95/month</b>{"\n"}
                      Policy: <b>FG-2026-48291</b>
                    </div>
                    <div style={{marginBottom:8}}>
                      To make a claim or ask questions:{"\n"}
                      <a href="#" onClick={e=>{e.preventDefault();showToast("Support link copied for this prototype.", "action");}}>grayquest.com/feeguard/support</a>
                    </div>
                    <div style={{marginBottom:8}}>
                      To view full policy terms:{"\n"}
                      <a href="#" onClick={e=>{e.preventDefault();showToast("Policy terms preview opened in this prototype.", "info");}}>grayquest.com/feeguard/terms</a>
                    </div>
                    <div>Thank you for choosing FeeGuard by GrayQuest.</div>
                    <div className="meta">10:42 AM <span className="ticks"><I.check size={11} sw={2.6} /></span></div>
                  </div>
                ) : (
                  <div className="bubble">
                    <div className="tail"></div>
                    <div style={{marginBottom:8}}>Hi Rajesh,</div>
                    <div style={{marginBottom:8}}>Your next fee payment for Aarav at Delhi Public School is coming up.</div>
                    <div style={{marginBottom:8}}>Your FeeGuard protection renews with your payment.</div>
                    <div style={{marginBottom:8}}>
                      Coverage: <b>₹1,85,000/year</b>{"\n"}
                      Premium: <b>₹95/month</b>{"\n"}
                      Status: <b>Active</b>
                    </div>
                    <div style={{marginBottom:8}}>Stay covered. Your child's education continuity matters.</div>
                    <div style={{marginBottom:8}}>
                      Continue protection:{"\n"}
                      <a href="#" onClick={e=>{e.preventDefault();showToast("Renewal link copied for this prototype.", "action");}}>grayquest.com/feeguard/renew</a>
                    </div>
                    <div>
                      Have questions?{"\n"}
                      <a href="#" onClick={e=>{e.preventDefault();showToast("Support link copied for this prototype.", "action");}}>grayquest.com/feeguard/support</a>
                    </div>
                    <div className="meta">9:15 AM <span className="ticks"><I.check size={11} sw={2.6} /></span></div>
                  </div>
                )}
              </div>
              <div className="chat-foot-bar">
                <div className="compose">Type a message…</div>
              </div>
            </div>

            <div className="chat-context">
              <span>Sent to +91 98765 43210</span>
              <button className="btn subtle sm" onClick={()=>go("dash")}><I.back /> Back to dashboard</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =============================================
   APP
============================================= */
function App(){
  const [screen, setScreen] = useState("success");
  const [plan, setPlan] = useState("monthly");
  const [toast, setToast] = useState({msg:"",show:false,variant:"info"});
  const toastTimer = useRef(null);

  const showToast = useCallback((msg, variant="info")=>{
    setToast({msg, show:true, variant});
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(()=>setToast(t=>({...t,show:false})), 2500);
  },[]);

  const go = (s) => { setScreen(s); };

  let view = null;
  switch(screen){
    case "success": view = <PageSuccess go={go} showToast={showToast} />; break;
    case "intro":   view = <PageIntro go={go} showToast={showToast} />; break;
    case "how":     view = <PageHow go={go} showToast={showToast} />; break;
    case "pricing": view = <PagePricing go={go} plan={plan} setPlan={setPlan} showToast={showToast} />; break;
    case "details": view = <PageDetails go={go} showToast={showToast} />; break;
    case "nominee": view = <PageNominee go={go} showToast={showToast} />; break;
    case "consent": view = <PageConsent go={go} plan={plan} showToast={showToast} />; break;
    case "confirm": view = <PageConfirm go={go} plan={plan} showToast={showToast} />; break;
    case "dash":    view = <PageDash go={go} plan={plan} showToast={showToast} />; break;
    case "policy":  view = <PagePolicy go={go} showToast={showToast} />; break;
    case "chat":    view = <PageChat go={go} variant="confirm" showToast={showToast} />; break;
    case "renew":   view = <PageChat go={go} variant="renew" showToast={showToast} />; break;
    case "claims":  view = <PageClaims go={go} showToast={showToast} />; break;
    default: view = <PageSuccess go={go} showToast={showToast} />;
  }

  return (
    <div className="win">
      <div style={{position:"relative",flex:1,minHeight:0,display:"flex",flexDirection:"column"}}>
        {view}
        <Toast msg={toast.msg} show={toast.show} variant={toast.variant} />
      </div>
    </div>
  );
}

export default App;
