'use client'

import Link from "next/link";
import { useAuth } from "../context/auth";

export default function Navbar() {
    const {user} = useAuth();

    return (
        <footer>
            <Link href="/" className="m-2">home</Link>
            <Link href="/profile">profile</Link>

            {user? <div>Logged in</div>:<div>Not Logged</div>}
        </footer>
    )
}