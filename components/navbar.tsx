import Link from "next/link";

export default function Navbar() {
    return (
        <div className=" py-2 md:py-3 border-b shadow px-4 md:px-6">
            <Link href={"/"}>
                <div className=" flex items-center gap-2">
                    {/* logo */}
                    <div>
                        <img className=" size-18" src="/logo.png" alt="" />
                    </div>
                    <p className=" text-xl font-semibold">Feedback</p>
                </div>
            </Link>

        </div>
    )
}