import { useState } from "react";
import { useForm } from "react-hook-form";

function LeadForm({ compact = false, title = "Book a free counselling session" }) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  return (
    <div className="glass-panel rounded-[1.8rem] bg-[rgba(255,251,245,0.82)] p-6 md:p-7">
      <div className="font-serif text-3xl">{title}</div>
      <p className="text-muted mt-3 leading-7">
        Tell us your goal, current level, and preferred timings. We will suggest the right path instead of pushing a one-size-fits-all batch.
      </p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <input
          className="form-field"
          placeholder="Full name"
          {...register("name", { required: "Name is required" })}
        />
        {errors.name ? <p className="text-sm text-amber-200">{errors.name.message}</p> : null}
        <input
          className="form-field"
          placeholder="Phone number"
          {...register("phone", { required: "Phone is required" })}
        />
        {errors.phone ? <p className="text-sm text-amber-200">{errors.phone.message}</p> : null}
        {!compact ? (
          <input
            className="form-field"
            placeholder="Email address"
            {...register("email")}
          />
        ) : null}
        <textarea
          rows="4"
          className="form-field"
          placeholder="Tell us whether you're interested in spoken English, IELTS, or both"
          {...register("message", { required: "Please share your goal" })}
        />
        {errors.message ? <p className="text-sm text-amber-200">{errors.message.message}</p> : null}
        <button className="cta-button cta-primary w-full" type="submit">
          Request Guidance
        </button>
        {submitted ? <p className="text-sm text-[var(--accent)]">Thanks! This demo form is ready to connect to your preferred backend or CRM.</p> : null}
      </form>
    </div>
  );
}

export default LeadForm;
