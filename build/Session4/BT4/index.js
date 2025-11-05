"use strict";
const handleUnionType = (value) => {
    if (typeof value === "string") {
        console.log(`So ky tu:${value.length}`);
    }
    else if (typeof value === "number") {
        console.log(value % 2 === 0 ? "Day la so chan" : "Day ola so le");
    }
};
handleUnionType("tmd");
handleUnionType(1);
handleUnionType(2);
//# sourceMappingURL=index.js.map