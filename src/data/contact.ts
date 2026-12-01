import { images } from "./images";
import { site } from "./site";

export const contactContent = {
  panel: {
    image: images.contactPanel,
    title: "Get in touch",
    text: "Tell us about your project and we will come back with a clear next step.",
  },
  form: {
    title: "Send us a message",
    text: "The more detail you share, the better we can prepare for our first conversation.",
    success: "Thank you. We have received your message and will get back to you soon.",
  },
  toast: {
    title: "Message sent",
    text: `Thanks for reaching out. ${site.responseTime}`,
  },
};

export const contactServiceOptions = {
  default: "Not sure yet",
  freeCheck: "Free IT and security check",
};
