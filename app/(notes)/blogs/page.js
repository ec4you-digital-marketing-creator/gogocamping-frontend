import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import { blogData, blogsSlots } from "@/components/blogs";
import "@/styles/pages/blogs.css";

export const metadata = {
  title: "Field Notes – GOGOCamping | Stories from the Jawadhu Hills",
  description: "Field notes from GOGOCamping – stories, sightings, skies and other things worth writing down in the Jawadhu Hills.",
};

export default async function Page() {
  const slots = blogsSlots(await blogData());
  return (
    <>
      <SiteNav variant="solid" current="blogs" />
      <LegacyPage file="blogs.html" slots={slots} />
    </>
  );
}
