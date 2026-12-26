import { saveAndSnap, saveJob } from './actions';

type Job = { id?: string; business_name?: string; website_url?: string; logo_url?: string; screenshot_url?: string };

export default function JobForm({ job = {} }: { job?: Job }) {
  return (
    <form action={saveJob}>
      <input type="hidden" name="id" value={job.id ?? ''} />
      <label>Business name<input name="business_name" defaultValue={job.business_name ?? ''} required={!job.id} /></label>
      <label>Website address<input name="website_url" defaultValue={job.website_url ?? ''} /></label>
      {(['logo', 'screenshot'] as const).map((k) => (
        <label key={k}>New {k}
          {job[`${k}_url`] && <img src={job[`${k}_url`]} alt={`Current ${k}`} />}
          <input type="file" name={k} accept="image/png,image/jpeg,image/webp" />
        </label>
      ))}
      <label>Screenshot wait
        <select name="wait" defaultValue="3">
          <option value="3">3 seconds</option><option value="6">6 seconds</option><option value="10">10 seconds, slow sites</option>
        </select>
      </label>
      <button className="btn">Save</button>
      <button className="btn" formAction={saveAndSnap}>Save and take screenshot</button>
    </form>
  );
}
