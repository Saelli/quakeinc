import { RequestWebsiteForm } from '@/components/request-website-form';

export default function RequestAppPage() {
  return (
    <section>
      <div className="container mx-auto flex flex-col items-center">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">
            Request Mobile App Android IOS
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Fill out the form below to kickstart your new mobile app project.
            We're excited to learn about your ideas!
          </p>
        </div>
        <div className="mt-12 w-full">
          <RequestWebsiteForm />
        </div>
      </div>
    </section>
  );
}
