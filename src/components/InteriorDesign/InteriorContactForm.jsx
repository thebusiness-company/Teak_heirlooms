import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

const TIMELINE_OPTIONS = [
  "Immediate",
  "Less than 3 months",
  "Between 3 to 6 months",
  "More than 6 months",
];

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  const digits = values.phone.replace(/\D/g, "");
  if (
    !/^[+\d][\d\s\-()]*$/.test(values.phone.trim()) ||
    digits.length !== 10 ) {
    errors.phone = "Enter a valid contact number";
  }
  if (values.location.trim().length < 2)
    errors.location = "Tell us where the project is located.";
  if (!TIMELINE_OPTIONS.includes(values.timeline))
    errors.timeline = "Please choose a project timeline.";
  // if (values.message.trim().length < 10)
  //   errors.message = "Share a few words about your space, at least 10 characters.";
  return errors;
}

const EMPTY_FORM = {
  name: "",
  phone: "",
  location: "",
  timeline: "",
  message: "",
};

export default function InteriorContactForm( { contactRef } ) {

  const successRef = useRef(null);

  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAttempted(true);
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`id-${firstInvalid}`)?.focus();
      return;
    }
    // TODO (backend handoff): submit `values` to the real enquiry endpoint here.
    // Intentionally frontend-only: nothing is sent anywhere.
    setSubmitted(true);
  };

  const resetForm = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setAttempted(false);
    setSubmitted(false);
  };

  const inputBase =
    "w-full bg-transparent border-0 border-b py-3 text-base text-[#360100] placeholder:text-[#360100]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C0300] rounded-none";

  const field = (name, label, children, hint) => (
    <div>
      <label
        htmlFor={`id-${name}`}
        className="mb-1 block text-sm text-[#360100]/80"
      >
        {label}
      </label>
      {children}
      {errors[name] && (
        <p
          id={`err-${name}`}
          className="mt-2 text-sm text-[#9C0300]"
        >
          {errors[name]}
        </p>
      )}
      {hint && !errors[name] && (
        <p className="mt-2 text-xs text-[#360100]/50">
          {hint}
        </p>
      )}
    </div>
  );

  const inputProps = (name) => ({
    id: `id-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    required: name !== "message",
    "aria-invalid": errors[name] ? "true" : "false",
    "aria-describedby": errors[name] ? `err-${name}` : undefined,
    className: `${inputBase} ${errors[name] ? "border-[#9C0300]" : "border-[#360100]/30"}`,
  });

  return (
    <div className="th-interior w-full overflow-x-hidden bg-[#faf7f2] text-[#360100]">
      <section
        ref={contactRef}
        id="consultation"
        aria-labelledby="contact-heading"
        className="scroll-mt-4 px-6 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="text-4xl font-light leading-tight md:text-6xl font-infant"
            >
              Tell us about the room you have in mind
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#360100]/75">
              Planning your home interiors? Share your ideas and let’s create a
              space that feels like you.
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="border border-[#3b493f]/40 p-8 md:p-12 focus:outline-none"
              >
                <p className="text-3xl font-light md:text-4xl font-infant">
                  Thank you, {values.name.trim()}. We will get back to you soon.
                </p>
                {/* <p
                  className="mt-4 max-w-lg text-base leading-relaxed text-[#360100]/75"
                >
                  Online submission is still being set up, so this enquiry has
                  not been sent to Teak Heirlooms yet.
                </p> */}
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 text-base underline underline-offset-8 decoration-[#360100]/40 transition-colors hover:decoration-[#9C0300] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C0300] cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid gap-8 sm:grid-cols-2"
              >
                {field(
                  "name",
                  "Your name *",
                  <input
                    {...inputProps("name")}
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                  />,
                )}
                {field(
                  "phone",
                  "Contact number *",
                  <input
                    {...inputProps("phone")}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="98765 43210"
                  />,
                )}
                {field(
                  "location",
                  "Project location *",
                  <input
                    {...inputProps("location")}
                    type="text"
                    autoComplete="address-level2"
                    placeholder="City or neighbourhood"
                  />,
                )}
                {field(
                  "timeline",
                  "Project timeline *",
                  <select {...inputProps("timeline")}>
                    <option value="" disabled>
                      Select a timeline
                    </option>
                    {TIMELINE_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>,
                )}
                <div className="sm:col-span-2">
                  {field(
                    "message",
                    "About your space",
                    <textarea
                      {...inputProps("message")}
                      rows={5}
                      placeholder="Which rooms, the look you like, and anything we should know"
                      className={`${inputBase} resize-y ${errors.message ? "border-[#9C0300]" : "border-[#360100]/30"}`}
                    />,
                  )}
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full bg-[#9C0300] px-10 py-4 text-base text-white transition-colors duration-300 hover:bg-[#360100] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C0300] cursor-pointer"
                  >
                    Request a consultation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

InteriorContactForm.propTypes = {
  contactRef: PropTypes.shape({
    current: PropTypes.instanceOf(Element),
  }),
};
