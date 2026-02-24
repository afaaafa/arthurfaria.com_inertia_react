import { ReelCard, ReelTemplateLayout } from "@/components/reels";

export default function Index() {
  return (
    <div className="flex h-screen flex-col overflow-hidden py-4">
      <section className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto overflow-x-hidden snap-y snap-mandatory overscroll-y-none text-white">
        <ReelCard>
          <ReelTemplateLayout
            upperContent={
              <div className="flex items-center justify-center">
                <h1 className="px-6 pt-8 pb-4 text-3xl font-bold">Arthur Faria</h1>
              </div>
            }
            lowerContent={
              <img
              src="https://egw.news/uploads/news/1/17/1746781166834_1746781166835.webp"
              alt="Placeholder"
              className="w-full h-full rounded-b-2xl object-cover"
            />
            }
          />
        </ReelCard>
      </section>
    </div>
  );
}
