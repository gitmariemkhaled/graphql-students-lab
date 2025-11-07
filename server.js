const express = require("express");
const { ApolloServer, gql } = require("apollo-server-express");
const mongoose = require("mongoose");
const Student = require("./models/Student");
const  Course  = require("./models/Course");
// In-memory data storage
let students = [
 {
 id: "1",
 name: "Ahmed Hassan",
 email: "ahmed@iti.edu",
 age: 22,
 major: "Computer Science"
 },
 {
 id: "2",
 name: "Fatma Ali",
 email: "fatma@iti.edu",
 age: 21,
 major: "Information Systems"
 }
];
let courses = [
 {
 id: "1",
 title: "Data Structures",
 code: "CS201",
 credits: 3,
 instructor: "Dr. Mohamed"
 },
 {
 id: "2",
 title: "Database Systems",
 code: "CS301",
 credits: 4,
 instructor: "Dr. Sarah"
 }
];
// Enrollment tracking (studentId -> [courseIds])
let enrollments = {
 "1": ["1", "2"], // Ahmed enrolled in both courses
 "2": ["2"] // Fatma enrolled in Database Systems
};
// ============= TODO: DEFINE YOUR SCHEMA HERE =============
const typeDefs = gql`
type Student{
   id: ID !
   name: String !
   email: String !
   age: Int !
   major: String 
   courses: [Course!]!
}

type Course {

  id: ID !
  title: String !
  code: String !
  credits: Int !
  instructor: String !
  students: [Student!]!
}

 type Query {
 getAllStudents :[Student!]!
 getAllCourses :[Course!]!
 getStudent(id: ID!) :Student
 getCourse(id: ID!)  :Course
 searchStudentsByMajor(major: String!) : [Student!]!
 hello: String!
 }

 type Mutation {
   addStudent(name: String!, email: String!, age: Int!, major: String): Student!
    addCourse(title: String!, code: String!, credits: Int!, instructor: String!): Course!
    updateStudent(id: ID!, name: String, email: String, age: Int, major: String): Student!
    updateCourse(id: ID!, title: String, code: String, credits: Int, instructor: String): Course!
    deleteStudent(id: ID!): Boolean!
    deleteCourse(id: ID!): Boolean!
     
  }
`;
// ============= TODO: IMPLEMENT YOUR RESOLVERS HERE

const resolvers = {
 Query: {
  getAllStudents:()=> students,
  getAllCourses:()=> courses,
  getStudent:(_,{id}) =>{
      return students.find((s) => s.id === id);
  },
  getCourse:(_,{id}) =>{
      return courses.find((c)=> c.id ===id);
  },
  searchStudentsByMajor :(_,{major}) =>{
    return students.find((s) => s.major === major);
  },
 hello: () => 'hello world'
 },
    Mutation: {
     addStudent: async  (_,{name,email,age,major})=>{
       const newStudent = new Student({name,email,age,major});
       await newStudent.save();
       return newStudent;
     },
        addCourse: async (_,{title,code,credits,instructor})=>{
            const newCourse = new Course({title,code,credits,instructor});
            await newCourse.save();
            return newCourse;
        },
        updateStudent: async (_,{id,name,email,age,major})=>{
            const updatedStudent = await Student.findByIdAndUpdate(
                id,
                {name,email,age,major},
                {new:true}
            );
            return updatedStudent;
        },
        updateCourse: async (_,{id,title,code,credits,instructor})=>{
            const updatedCourse = await Course.findByIdAndUpdate(   
                id,
                {title,code,credits,instructor},
                {new:true}
            );
            return updatedCourse;
        },
        deleteStudent: async (_,{id})=>{
            const res = await Student.findByIdAndDelete(id);
            return res ? true : false;
        },
        deleteCourse: async (_,{id})=>{
            const res = await Course.findByIdAndDelete(id);
            return res ? true : false;
        }
    },
};
// ============= SERVER SETUP (DO NOT MODIFY) =============
async function start() {
 const app = express();
 const server = new ApolloServer({
 typeDefs: typeDefs,
 resolvers: resolvers,
 });
 await server.start();
 server.applyMiddleware({ app, path: "/graphql" });
 app.listen(5000, () => {
 console.log("App Running on http://localhost:5000/graphql");
 });
}
start();