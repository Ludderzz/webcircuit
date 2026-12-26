import { login } from '../actions';
import '../admin.css';

export const metadata = { title: 'Admin login', robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ failed?: string }> }) {
  return (
    <article className="admin">
      <h1>Admin</h1>
      {(await searchParams).failed && <p role="alert">Those details didn’t work.</p>}
      <form action={login}>
        <label>Email<input name="email" type="email" required autoComplete="username" /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
        <button className="btn">Log in</button>
      </form>
    </article>
  );
}
