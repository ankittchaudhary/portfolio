import Image from "next/image";

export default function DynamicIsland() {
    return (<div className="absolute left-1/2 top-3 z-20 h-8 w-[126px] -translate-x-1/2 rounded-full bg-black">

        <div className="absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-gradient-to-br from-zinc-500 to-black">

            <Image
                src="/camera_lens.png"
                fill
                alt=""
                className=""
            />

        </div>

    </div>
    );
}