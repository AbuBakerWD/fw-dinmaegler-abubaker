/* eslint-disable @next/next/no-img-element */

export default function ImageTestPage() {
  const baseUrl =
    "https://dinmaegler.up.railway.app";

  const filename =
    "thumbnail_svogerslevhovedgade_189.jpg";

  const urls = [
    `${baseUrl}/static/${filename}`,
    `${baseUrl}/public/${filename}`,
    `${baseUrl}/uploads/${filename}`,
    `${baseUrl}/media/${filename}`,
    `${baseUrl}/files/${filename}`,
    `${baseUrl}/img/${filename}`,
  ];

  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <h1 className="mb-8 text-3xl font-bold">
        Image URL Test
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {urls.map((url) => (
          <article
            key={url}
            className="overflow-hidden rounded-lg bg-white p-4 shadow"
          >
            <img
              src={url}
              alt="Property image test"
              className="h-52 w-full bg-slate-200 object-cover"
            />

            <p className="mt-4 break-all text-sm">
              {url}
            </p>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-blue-600 underline"
            >
              Open image
            </a>

          </article>
        ))}

      </div>

    </main>
  );
}