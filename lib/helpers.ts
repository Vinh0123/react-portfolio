export const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(" ")
}

export const formatDate = (date: string) => {
  return date === "Present" ? date : new Date(date).getFullYear().toString()
}

export const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  element?.scrollIntoView({ behavior: "smooth" })
}
