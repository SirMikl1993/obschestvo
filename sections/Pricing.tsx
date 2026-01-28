"use client";

import CheckIcon from '@/assets/check.svg'
import {twMerge} from "tailwind-merge";
import React from "react";
import {motion} from "framer-motion";
import Image from "next/image";

const pricingTiers = [
    {
        title: "Просто знакомый",
        monthlyPrice: 0,
        buttonText: "мы еще подумаем",
        popular: false,
        inverse: false,
        features: [
            "Безответственные советы",
            "Игры с правилами",
            "Обучение безответственности",
            "Слиться в самый последний момент",
            "Предложить свое анти-событие",
        ],
    },
    {
        title: "Член",
        monthlyPrice: 48,
        buttonText: "Стать ООБшником",
        popular: true,
        inverse: true,
        features: [
            "Непредсказуемые приключения",
            "Эксперименты с ответственностью",
            "Участие в шабашах ОББ",
            "Незапланированные встречи",
            "Сюрпризные праздники",
            "Утро первого января",
            "Мечта о 10-ом месте",
        ],
    },
    {
        title: "Кристина Борисовна",
        monthlyPrice: 12,
        buttonText: "КБ подумает",
        popular: false,
        inverse: false,
        features: [
            "Случайные подарки",
            "Обижаться на любой юмор",
            "Писать с орфографическими ошибками",
            "Безответственные инвестиции",
            "Говорить ... Тишина",
            "Оформляться в рассрочку",
            "Командовать всеми",
            "Подготовка к событию за 2 месяца",
            "Кинуть обидку в середине подготовки",
            "Пропадать на неделю",
        ],
    },
];

export const Pricing = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container">
                <div className="section-heading">
                    <h2 className="section-title">
                        Расценки в ОББ
                    </h2>
                    <p className="section-description mt-5">
                        Бесплатно навсегда. Обновитесь, станьте лучшей версией себя, чтобы получить экстра возможности,
                        лучшую безопасность и эксклюзивный доступ.
                    </p>
                </div>
                <div className="flex flex-col gap-6 items-center mt-10 lg:flex-row lg:items-end lg:justify-center">
                    {pricingTiers.map(({title, monthlyPrice, buttonText, popular, inverse, features}) => (
                        <div
                            className={twMerge("card", inverse && "border-black bg-black text-white")} key={title}>
                            <div className="flex justify-between">
                                <h3 className={twMerge("text-lg font-bold text-black/50", inverse && "text-white/60")}>{title}</h3>
                                {
                                    popular && (
                                        <div className="inline-flex text-sm px-4 py-1.5 rounded-xl border border-white/20">
                                            <motion.span
                                                animate={{
                                                    backgroundPositionX:"100%",
                                                }}
                                                transition={{
                                                    duration: 1,
                                                    repeat: Infinity,
                                                    ease: "linear",
                                                    repeatType: "loop"
                                                }}
                                                className="bg-[linear-gradient(to_right,#DD7DDF,#E1CD86,#BBCB92,#71C2EF,#3BFFFF,#DD7DDF)] [background-size:200%] text-transparent bg-clip-text font-medium">
                                                Popular
                                            </motion.span>
                                        </div>
                                    )
                                }
                            </div>
                            <div className="flex items-baseline gap-1 mt-[30px]">
                                <span className="text-4xl font-bold tracking-tighter leading-none">BYN {monthlyPrice}</span>
                                <span className="tracking-tight font-bold text-black/50">/месяц</span>
                            </div>
                            <button className={twMerge("btn btn-primary w-full mt-[30px]", inverse && "bg-white text-black")}>{buttonText}</button>
                            <ul className="flex flex-col gap-8 mt-8">
                                {features.map((feature) => (
                                    <li className="flex text-sm items-center gap-4" key={feature}>
                                        <Image src={CheckIcon} alt="" className="h-6 w-6" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
