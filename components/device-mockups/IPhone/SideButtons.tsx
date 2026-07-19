interface SideButtonsProps {
    className?: string;
}

const SideButtons = ({ className }: SideButtonsProps) => {
    return (
        <>
            {/* Left Side */}
            <div className="absolute -left-[3px] top-24">
                <div className="h-10 w-[3px] rounded-l-full bg-zinc-700" />

                <div className="mt-4 h-16 w-[3px] rounded-l-full bg-zinc-700" />

                <div className="mt-3 h-16 w-[3px] rounded-l-full bg-zinc-700" />
            </div>

            {/* Right Side */}

            <div className="absolute -right-[3px] top-36">
                <div className="h-24 w-[3px] rounded-r-full bg-zinc-700" />
            </div>
        </>
    );
};

export default SideButtons;