import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const ServicesDetails = () => {
  const highlights = [
    "Strategy and discovery workshop",
    "Custom UI and component build",
    "Performance and accessibility pass",
    "Launch checklist and handoff",
  ];

  const deliverables = [
    { label: "Timeline", value: "2-4 weeks" },
    { label: "Updates", value: "Weekly check-ins" },
    { label: "Support", value: "30 days post-launch" },
  ];

  const navigate = useNavigate();
  const param=useParams();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm md:p-10">
        <button
          onClick={handleBack}
          className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900"
        >
          <span>&larr;</span> Back to Services
        </button>
        <h1 className="text-slate-700">Services {param.name}</h1>

        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Service Details
            </p>
            <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Frontend Experience Design
            </h1>
            <p className="max-w-2xl text-slate-600">
              We craft fast, clean, and conversion-ready interfaces for startups
              and product teams. This service covers the full build from
              discovery to launch-ready UI.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                UI Build
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                React + Vite
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                Tailwind CSS
              </span>
            </div>
          </div>

          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Starting at
            </p>
            <p className="mt-2 text-3xl font-bold text-slate-900">$1,200</p>
            <p className="mt-2 text-sm text-slate-600">
              Flexible payment plans available. Scope and pricing are finalized
              after discovery.
            </p>
            <button className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
              Book a Call
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900">
              What You Get
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              A practical, ship-ready UI that fits your roadmap and scales with
              your product.
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-slate-900" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900">
              Delivery Details
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Clear expectations so your team knows what to plan for.
            </p>
            <div className="mt-4 space-y-4">
              {deliverables.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm"
                >
                  <span className="font-medium text-slate-700">
                    {item.label}
                  </span>
                  <span className="text-slate-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-slate-900 px-6 py-8 text-white md:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold">Ready to get started?</h3>
              <p className="mt-2 text-sm text-slate-200">
                Share your goals and timeline. We will respond within 24 hours.
              </p>
            </div>
            <button className="w-full rounded-xl bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 md:w-auto">
              Request Proposal
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesDetails;
