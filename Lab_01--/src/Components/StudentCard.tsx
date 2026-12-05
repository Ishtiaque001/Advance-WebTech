import { useState } from "react";
import Simage from "../assets/avator.png"

type Student = {
    name: string,
    id: string,
    cgpa : number,
    major: string
    avator : string
}

const std1: Student =
{
    name: "Mr. Sam",
    id: "23-99890-1",
    cgpa: 4.00,
    major : "CSE",
    avator: Simage
}

const std2: Student =
{
    name: "Mr. Jensen",
    id: "23-9790-1",
    cgpa: 2.25,
    major : "EEE",
    avator: Simage
}

const std3: Student =
{
    name: "Mr. Ram Altman",
    id: "23-99866-1",
    cgpa: 3.35,
    major : "ECE",
    avator: Simage
}

const std4: Student =
{
    name: "CR7",
    id: "23-9660-1",
    cgpa: 2.78,
    major : "English",
    avator: Simage
}


