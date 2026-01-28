import Image from "next/image";
import logo from "@/assets/logosaas.png";
import SocialX from "@/assets/social-x.svg";
import SocialInsta from "@/assets/social-insta.svg";
import SocialLinkedIn from "@/assets/social-linkedin.svg";
import SocialPin from "@/assets/social-pin.svg";
import SocialYoutube from "@/assets/social-youtube.svg";

export const Footer = () => {
    return (
        <footer className="bg-black text-[#BCBCBC] text-sm py-10 text-center">
            <div className="container">
                <div className="inline-flex relative before:content-[''] before:top-2 before:bottom-0 before:w-full before:blur before:bg-[linear-gradient(to_right,#F87BFF,#FB92CF,#FFDD98,#C2F0B1,#2FD8FE)] before:absolute">
                    <Image src={logo} alt="logo sass" width={40} className="relative"/>
                </div>
                <nav className="flex flex-col md:flex-row md:justify-center gap-6 mt-6">
                    <a href="https://www.instagram.com/kristinaermackova45/" target="_blank">Про ОББ</a>
                    <a href="https://www.instagram.com/kristinaermackova45/" target="_blank">Достижения</a>
                    <a href="https://www.instagram.com/kristinaermackova45/" target="_blank">Заказчики</a>
                    <a href="https://www.instagram.com/kristinaermackova45/" target="_blank">Расценки</a>
                    <a href="https://www.instagram.com/kristinaermackova45/" target="_blank">Помощь</a>
                    <a href="https://www.instagram.com/kristinaermackova45/" target="_blank">Карьера</a>
                </nav>
                <div className="flex justify-center gap-6 mt-6">
                    <Image src={SocialX} alt=""/>
                    <Image src={SocialInsta} alt=""/>
                    <Image src={SocialLinkedIn} alt=""/>
                    <Image src={SocialPin} alt=""/>
                    <Image src={SocialYoutube} alt=""/>
                </div>
                <p className="mt-6">&copy; 2025 ОББ, Inc. Все права защищены.</p>
            </div>
        </footer>
    );
};
