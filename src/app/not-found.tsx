import Link from "next/link";

export default function NotFound() {
  return (
    <div className="notfound-page">
      <main className="notfound-card">
        <img
          src="/assets/img/Miku_02_sekai_sticker.png"
          alt="Chibi Hatsune Miku looking surprised"
          className="notfound-chibi"
          width={128}
          height={128}
        />
        <span className="notfound-badge">Error 404 · Track Missing</span>
        <h1 className="notfound-title">Off-Key Route!</h1>
        <p className="notfound-desc">
          Looks like this page is not on the setlist. Let&apos;s get you back to Fatar Gaza&apos;s portfolio stage.
        </p>
        <div className="notfound-actions">
          <Link href="/" className="notfound-home-btn">
            Back to Home ♪
          </Link>
        </div>
      </main>
    </div>
  );
}
