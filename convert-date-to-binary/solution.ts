const convertDateToBinary = (date: string): string => date.split("-").map((n) => +n).map(n => n.toString(2)).join("-")
