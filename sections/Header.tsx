import ArrowRight from "@/assets/arrow-right.svg";
import Logo from "@/assets/logosaas.png"
import Image from "next/image";
import MenuIcon from "@/assets/menu.svg"

export const Header = () => {
    return (
        <header className="sticky top-0 backdrop-blur-sm z-20">
            <div className="flex justify-center items-center py-3 bg-black text-white text-sm gap-3">
                <p className="text-white/60 hidden md:block text-center">Общество безграничной безответственности не несет ответственности за любые последствия,
                    возникающие в результате использования информации, представленной на этом сайте.
                    Все материалы на сайте предоставлены исключительно в развлекательных целях.</p>
                <div className="inline-flex gap-1 items-center">
                    <p>Дисклеймер</p>
                    <Image src={ArrowRight} alt="" className="h-4 w-4 justify-center items-center"/>
                </div>
            </div>
            <div className="py-5">
                <div className="container">
                    <div className="flex items-center justify-between">
                        <Image src={Logo} alt="Sass logo" height={40} width={40} />
                        <Image src={MenuIcon} alt="" className="h-5 w-5 md:hidden"/>
                        <nav className="hidden md:flex gap-6 text-black/60 items-center">
                            <a href="https://www.instagram.com/kristinaermackova45/" target="_blank" >Об ОББ</a>
                            <a href="https://www.tiktok.com/@user11kristi04.1992?_t=ZM-8t8plZmDV4Q&_r=1" target="_blank" >Конкурсы ОББ</a>
                            <a href="https://www.tiktok.com/@user11kristi04.1992?_t=ZM-8t8plZmDV4Q&_r=1" target="_blank" >ОББшки</a>
                            <a href="https://www.tiktok.com/@user11kristi04.1992?_t=ZM-8t8plZmDV4Q&_r=1" target="_blank" >Кристина Борисовна</a>
                            <a href="https://www.tiktok.com/@user11kristi04.1992?_t=ZM-8t8plZmDV4Q&_r=1" target="_blank" >Толковый словарь КБ</a>
                            <button className="bg-black text-white px-4 py-2 rounded-lg font-medium inline-flex align-items justify-center tracking-tight">Войди в ОББ</button>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};
