import React from "react";

const ListCourse: React.FC = () => {
    const courses = ["HTML", "CSS", "JavaScript", "ReactJS"];

    return (
        <div style={{textAlign: "center", marginTop: "20px"}}>
            <h2>Danh sách khóa học</h2>
            <ol style={{display: "inline-block", textAlign: "left"}}>
                {courses.map((course, index) => (
                    <li key={index}>{course}</li>
                ))}
            </ol>
        </div>
    );
};

export default ListCourse;