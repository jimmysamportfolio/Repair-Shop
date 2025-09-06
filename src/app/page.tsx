import Link from "next/link"

export default function Home() {
  return (
    <div className="home-img bg-cover bg-center">
        <main className="flex flex-col justify-center text-center max-w-5xl mx-auto h-dvh">
            <div className="flex flex-col gap-6 p-12 rounded-xl bg-black/90 w-4/5 sm:max-w-96 mx-auto text-white sm:text-2xl">
                <h1 className="text-4xl font-bold">Jimmy&apos;'s Computer <br />Repair Shop</h1>
                <address>
                    3325 Bayswater Avenue <br />
                    Coquitlam, BC, V3E 3G3
                </address>
                <p>
                    Open Daily: 9am to 5pm
                </p>
                <Link href="tel:778-522-7025" className="hover:underline">
                778-522-7025
                </Link>
            </div>
        </main>

    </div>
  );
}
