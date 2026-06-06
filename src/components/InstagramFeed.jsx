import { HiOutlineCamera } from "react-icons/hi2";
import { instagramPosts, site } from "../assets/siteData";

function InstagramFeed() {
  return (
    <section className="section pt-0">
      <div className="container-shell">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Instagram</span>
            <h2 className="section-title mt-4">The academy should feel active even before someone visits in person.</h2>
          </div>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-[var(--accent)]"
          >
            Follow on Instagram <HiOutlineCamera />
          </a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {instagramPosts.map((post) => (
            <div
              key={post}
              className="glass-panel flex aspect-square items-end rounded-[1.8rem] bg-[linear-gradient(180deg,rgba(201,110,75,0.16),rgba(255,255,255,0.56))] p-5"
            >
              <div>
                <div className="mb-3 inline-flex rounded-full bg-[rgba(255,255,255,0.58)] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                  Reel / Post
                </div>
                <div className="font-semibold">{post}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InstagramFeed;
