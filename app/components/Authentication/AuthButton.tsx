import { auth, signIn, signOut } from '@/auth';
import { Button } from '../../../components/ui/button';

export default async function AuthButton() {
  const session = await auth();

  if (session) {
    return (
      <div>
        <form
          className="flex flex-col items-center justify-center"
          action={async () => {
            'use server';
            await signOut();
          }}
        >
          <Button variant="outline" type="submit" className="w-full">
            Sign out
          </Button>
        </form>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col items-center justify-center"
      action={async () => {
        'use server';
        await signIn('google');
      }}
    >
      <Button type="submit">Sign in with Google</Button>
    </form>
  );
}
