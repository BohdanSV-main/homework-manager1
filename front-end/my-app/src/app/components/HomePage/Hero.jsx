import Image from "next/image";
import hero from "../../../../public/assets/Hero2.png"

export default function Hero() {
    return (
        <section className="relative">
            <Image
                src={hero}
                alt="Background"
                width={1200}
                height={600}
                className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/50">
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                    Homework Manager
                </h1>
                <h1 className="text-3xl md:text-3xl font-bold mb-4">
                    Organize Your Academic Life
                </h1>
                <div className="space-x-4">
                    <button className="bg-black px-4 py-2 rounded-md">Quick start</button>
                    <button className="bg-white text-black px-4 py-2 rounded-md">
                        Create note
                    </button>
                </div>
            </div>
        </section>
    );
}
