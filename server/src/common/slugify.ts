import slugify from "slugify";

const generateSlug = (text: string): string => {
    return slugify(text, {
        replacement: '-',
        remove: undefined,
        lower: false,
        strict: false,
        locale: 'vi',
        trim: true
    });
};

export default generateSlug;
