const formatLabel = (str) =>
    str.replace(/ /g, "-").replace(/\b\w/g,(char) => char.toUpperCase());

export default formatLabel