"use client";

import avatar1 from "@/assets/avatar-1.png";
import avatar2 from "@/assets/avatar-2.png";
import avatar3 from "@/assets/avatar-3.png";
import avatar4 from "@/assets/avatar-4.png";
import avatar5 from "@/assets/avatar-5.png";
import avatar6 from "@/assets/avatar-6.png";
import avatar7 from "@/assets/avatar-7.png";
import avatar8 from "@/assets/avatar-8.png";
import avatar9 from "@/assets/avatar-9.png";
import Image from "next/image";
import {motion} from "framer-motion";
import React from "react";

const testimonials = [
    {
        text: "Может так оно и надо нам, а может так-то и не надо оно нам ?",
        imageSrc: avatar2.src,
        name: "Андрей Андреевич",
        username: "@kastolom",
    },
    {
        text: "Ну что там по money ?",
        imageSrc: avatar1.src,
        name: "Кристина Борисовна",
        username: "@kristinaermackova45",
    },
    {
        text: "Ну бля. Как она заебала!",
        imageSrc: avatar3.src,
        name: "Анастасия Анатольевна",
        username: "@gnastya",
    },
    {
        text: "миндальная связь, ты на матрешку нас записала ?",
        imageSrc: avatar4.src,
        name: "Мария Андреевна",
        username: "@maryaashh",
    },
    {
        text: "Кристина Борисовна удалила сообщение",
        imageSrc: avatar5.src,
        name: "Кристина Борисовна",
        username: "@userkristinka",
    },
    {
        text: "Одна я ничего не понимаю ? Я просто вообще ничего не понимаю",
        imageSrc: avatar6.src,
        name: "Елизавета Федоровна",
        username: "@lizakyzmenkova95_",
    },
    {
        text: "Это опять все Кристина Борисовна ...",
        imageSrc: avatar7.src,
        name: "Михаил Александрович",
        username: "@sirmikl",
    },
    {
        text: "Какого вы меня по этим Европам вообще водите ???",
        imageSrc: avatar8.src,
        name: "Артем Григорьевич",
        username: "@csenitron",
    },
    {
        text: "Зато сколько поводов будет, что бы собраться",
        imageSrc: avatar9.src,
        name: "Ирина Олеговна",
        username: "@irisha.svis",
    },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: {className?:string; testimonials: typeof testimonials; duration?:number;}) => (
    <div className={props.className}>
        <motion.div animate={{
            translateY: "-50%",
        }}
                    transition={{
                        duration: props.duration || 10,
                        repeat: Infinity,
                        ease: "linear",
                        repeatType: "loop",
                    }} className="flex flex-col gap-6 pb-6">
            {[...new Array(2)].fill(0).map((_, index) => (
                <React.Fragment key={index}>
                    {props.testimonials.map(({text, imageSrc, name, username}) => (
                        <div key={name} className="card">
                            <div>{text}</div>
                            <div className="flex items-center gap-2 mt-5">
                                <Image src={imageSrc} alt={name} width={40} height={40} className=" h-10 w-10 rounded-full"/>
                                <div className="flex flex-col">
                                    <div className="font-medium tracking-tight leading-5">{name}</div>
                                    <div className="tracking-tight leading-5">{username}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </React.Fragment>
            ))}
        </motion.div>
    </div>
);

export const Testimonials = () => {
    return (<section className="bg-white py-0">
        <div className="container">
            <div className="section-heading">
                <div className="flex justify-center">
                    <div className="tag">
                        Отзывы
                    </div>
                </div>
                <h2 className="section-title mt-5">Цитаты великих ООБшников</h2>
                <p className="section-description mt-5">
                    Только вчитайтесь в эти великие отзывы великих людей
                </p>
            </div>
            <div
                className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[738px] overflow-hidden">
                <TestimonialsColumn testimonials={firstColumn} duration={15}/>
                <TestimonialsColumn testimonials={secondColumn} duration={19} className="hidden md:block"/>
                <TestimonialsColumn testimonials={thirdColumn} duration={17} className="hidden lg:block"/>
            </div>
        </div>
    </section>);
};
