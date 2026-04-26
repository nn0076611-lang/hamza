import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Featured Books 📖
      </h1>

      <div className="grid sm:grid-cols-2 gap-6">

        {/* Book 1 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/book1.jpg"
            alt="Book 1"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">The Great Story</h2>
        </div>

        {/* Book 2 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/book2.jpg"
            alt="Book 2"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Learning Next.js</h2>
        </div>

      </div>

    </div>
  );
}