
export default function FeedbackForm({ message, setMessage, contact, setContact, onSubmit, submitLabel }) {
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
      className="space-y-4"
    >
      <div>
        <label className="mb-1 block text-sm font-medium">Your feedback</label>
        <textarea
          className="w-full resize-none rounded-lg border border-neutral-200 p-3 outline-none focus:ring-2 focus:ring-neutral-800"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what went wrong or what we can improve…"
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Email (optional)</label>
          <input
            type="email"
            className="w-full rounded-lg border border-neutral-200 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
            value={contact.email}
            onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Phone (optional)</label>
          <input
            type="tel"
            className="w-full rounded-lg border border-neutral-200 p-2.5 outline-none focus:ring-2 focus:ring-neutral-800"
            value={contact.phone}
            onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
            placeholder="+91 XXXXX-XXXXX"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-white hover:bg-neutral-800 active:bg-black"
      >
        {submitLabel || "Submit"}
      </button>
    </form>
  );
}