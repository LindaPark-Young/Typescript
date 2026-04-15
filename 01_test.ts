// let num: number = 10;
// const greet: string = 'Hello TypeScript';
// const isOn: boolean = true;
// const person: object = { name: '손흥민'
// , age: 10 };
// const numbers: number[] = [1, 2, 3, 4, 5, 6];
// const bts: string[] = ['진','슈가','제이홉'];
// const item: [string, number, boolean]
//           = ['손흥민', 30, true];
// let name: any = '손흥민';
// name = 1;
// console.log(name);
// let empty:null = null;
// let notAssigned: undefined = undefined;

//형추론  함수의 매개변수와 반환값
// function add(num1:number, num2: number): number {
//     return num1 + num2;
// }

// const result = add(5, 4);
// const result1 = add('1','2');
// const result2: string = add(4, 5);
// const result3: number = add(4); 

//=====함수의 매개변수와 반환값======

// function sayHello(name: string): string {
// return `Hello ${name}`
// ;
// }
// let greeting = sayHello('RM');
// console.log(greeting);

//
//

// function sayHi(name: string): void { // 반환값 없음
// console.log(`Hi ${name}`);
// }
// const hi = sayHi('손흥민');
// console.log(hi);

// =====함수형 매개변수======
// function sayHello(name: string): string {
//     return `Hello ${name}`;
// }
// function greeting(name: string, callback: (name: string) => string ): string
// {
//     return callback(name);
// }
// const result = greeting('손흥민', sayHello);
// const result1 = greeting('이강인', (name: string) => `Hello
// ${name}`);
// console.log(result, result1);

// const result2 = greeting('이미미', sayHello);
//====== 형추론 =======
// let name = '손흥민'
// let age = 30
// let isOn = true
// const person1 = { name:'손흥민', age: 10};
// const bts = [' 진', '슈가', '제이홉'];
// console.log(typeof name);
// console.log(typeof age);
// console.log(typeof isOn);
// console.log(typeof person1);
// console.log(typeof bts);
// name = 1
// age = '1'
// person1 = {name:'RM'}

//====== 형추론 =======
//====== 형추론 =======

// function sayHello(name: string): string {
// return `Hello ${name}`
// ;
// }
// let greeting = sayHello('RM');
// function sayHello1(name: string) { //string으로 형추론
// return `Hello ${name}`
// ;
// }
// function sayHello2(name: string) { //void로 형추론
// console.log(`Hello ${name}`);
// return;
// }
// function sayHello3(name: string) { //void로 형추론
// console.log(`Hello ${name}`);
// }

// === union type =====

// let num: number | string = 10;
// num = '10';
// console.log(typeof num); // string

// function getAge(age: number | string): string {
//     return '저의 나이는 ' + age;
// }
// console.log(getAge(20));
// console.log(getAge('20'));

// //===== Quiz 함수 정의 실습 =====

// function gugudan (dan: number){
//     console.log(`======${dan}단=====`);
//   for(let i= 1; i < 10; i++) {
//     const result = `${dan} x ${i} =${dan * i}`;
//     console.log(result);

//   }
// }
// gugudan(2);


//== Quiz 함수 정의 실습 ==
// 점수 Score 를 매개변수로 전달 받아 학점(A,B~F)를 반환하는 함수를 정의 하고
// 여러번 호출 하시오

// function test(score) {
//     if (score >= 90){
//         grade = 'A'
//     } else if(score >= 80){
//         grade = 'B'
//     }else if(score >= 70){
//         grade = 'C'
//     }else if( score >=60) {
//         grade = 'D';
//    } else {
//        grade = 'F';
//  }
//   return grade
    
// }
// total = test(85);
// console.log(total);


// function ev(score: number):string {
//     if (score >= 90) { 
//         grade = 'A'
//     }
// }

// ====interface ===
// 객체의 타입을 정의 할떄 사용

// const person = { name: '손흥민', age: 30 };

// interface Person {
//   name: string;
//   age: number;
// }

// const person1: Person = {name: '손흥민', age: 30 };
// const person2: Person = {name: '손흥민'};
// const person3: Person = {name: '손흥민', age: 30, team: 'LA' };


// console.log(person1);
// console.log(person2);
// console.log(person3);


// //========
// function displayMovies(movieInfos) {
// for (const movie of movieInfos) {
// console.log(`[${movie.rank}위] ${movie.title}`);
// }

// interface Movie {
//   rank: number | string;
//   title: string

// }
// const movie1:Movie = {title: '왕과 사는 남자', rank: '1'};


//=====   옵션 속성 =======
// interface Student {
//   name: string;
//   grade: number;
//   major?: string;  // ?있어도 되고 없어도 된다
// }
// function studentInfo(s: Student) {
//   console.log(s.name);
//   console.log(s.grade);
// }
// studentInfo({ name: '손흥민', grade: 1, major: '컴공' });
// const s1: Student = { name: '손흥민', grade: 1,major: '컴공' };
// studentInfo(s1);
// const s2 = {name: '이미미', grade: 2, major: '영영' };
// studentInfo(s2);

//=== interface 상속========
// interface Person {
//   name: string;
//   age: number;
// }
// interface Student extends Person {
//   major: string;
// }
// const s: Student = { name: '이하늘', age: 18, major: '컴공' };

// const s1: Student = {name: '이미미', age: 20 , major: '영영' };


//====interface-union type ======

// interface Person {
//    name: string;
//    age: number;
// }
// const s: Student = {name: '최하늘', age: 23, major:'역사'};
// const s1: Player = {name: '최하늘', age: 23, skill:'gogo'};




// function description(p: Student | Player) {
// if ('major' in p) {
// const info = `${p.name},${p.age}, ${p.major}`
// ;
// console.log(info);
// return;
// }
// if ('skill' in p) {
// const info = `{p.name}, ${p.age}, ${p.skill}`
// ;
// console.log(info);
// }
// }
// description(p1);
// description(p2);

//======interface-intersection ==  타입 2개를 합쳐서 사용 ==
// interface Person {
// name: string;
// age: number;
// }
// interface Student extends Person {
// major: string;
// }
// interface Player extends Person {
// skill: string;
// }
// const p1: Student = { name: '손흥민'
// , age: 30, major: '컴공' };
// const p2: Player = { name: '손흥민'
// , age: 30, skill: '축구' };

// function info(p: Student & Player) {
//   const result = `{p.name},${p.major}, ${p.skill}`;
//   console.log(p.name);
// }
// info({ name: '손흥민', age: 30, major: '컴공', skill: '축구' });

//interface-선언병합
//같은 이름으로 interface를 정의하면 병합됨
//상속, 선언병합 
//
// interface Person {
// name: string;
// }
// interface Person {
// age: number;
// }
// interface Person {
// name: string;
// age: number;
// }
//
//====== interface-객체 모델링 ======
// interface Maker {
//       name: string;
//       country: string;
// }
// interface Car {
//       model: string;
//       maker: Maker;
// }

//Quiz-모델링실습
//http:/raw.githubusercontent.com/wapj/jsbackend/main/
//movieinfo.json
//위의 주소에 응답 JSON을 보고 interface를 사용해서 모델링하시오.
// 2개 전체는   movieInfos , 개별은 movie

// interface MovieInfos {
//  articleList: Movie[];
//  lastPublishTime: number;
//  moreList: boolean;

// }

// interface Movie {
//   title: string;
//   url: string;
//   image: string;
//   authorName: string;
//   authorUrl: string;
//   authorImage: string;
//   createTime: string;
// }

//4월14일
// QUIZ 
//Quiz-회원가입
//JavaScript 수업에 했던 회원가입(Promise사용버전)을
//TypeScript로 변환하라
//
//==============================

// interface User {
//   uname: string;
//   email: string;

// }

// const DB: User[] = [];


// function saveDB(user:User):Promise<User>{

//   const oldDBLength = DB.length;
// DB.push(user);
// console.log(`${user.uname} 저장 완료되었습니다.`);
// return new Promise((resolve, reject) => {
// if (DB.length > oldDBLength) {
// resolve(user);
// } else {
// reject(new Error('저장에 실패했습니다.!'));
// }
// });
// }
// //============

// function sendEmail(user:User):Promise<User> {
// console.log(`${user.email}으로 이메일을 발송했습니다.`);
// return new Promise((resolve) => {
// resolve(user);
// });
// }
// function getResult(user:User):Promise<string> {
// return new Promise((resolve) => {
// resolve(`${user.uname}님 등록 성공했습니다.`);
// });
// }


// //=============

// function registerByPromise(user:User):Promise<string | Error>  {
// const result = saveDB(user)
// .then(sendEmail)
// .then(getResult)
// .catch((error) => new Error(error));
// return result;
// }
// const myUser:User = { uname: '손흥민', email: 'son@naver.com' };
// const result:Promise<string | Error>  = registerByPromise(myUser);
// result.then(console.log);







//==== 타입 별칭 ===== 
// //특정 타입에 의미론적 별칭을 붙임, 중복 불가
// type PersonName = string;

// //type Person = {
// // unmae: string
// // email:string
// //} 인터페이스랑 별차이 없음 왜사용할까?

// let name: string ='신호탄';
// let name1: PersonName ='국기봉';

// function printAge(num: string | number) {
// console.log(num);
// }
// type Age = string | number;
// function printAge1(num:Age){
// console.log(num)
// }


//interface vs type




//TypeScript에서의 class정의

// class Person {
//     name: string;
//     age: number;
// constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
// }
// add(n1: number, n2: number): number {
//     return n1 + n2;
// }
// }
// let p:Person = new Person('손흥민', 30)

// class Student {
//   public name: string;
//   private grade: number;
//   constructor(name: string, grade: number) {
//     this.name = name;
//     this.grade = grade;
//   }
//   public get Grade():number {
//     return this.grade;
//   }
//   public set Grade(value: number) {
//     if (value < 1 || value > 4) {
//       throw new Error('학년은 1~4 사이여야 합니다.');
//     }
//     this.grade = value;
//   }
// }

// const person = new Person('손흥민', 30);
// const grade = person.Grade;
// console.log(grade);
// person.Grade = 20;
// console.log(person.Grade);



// class Student {
//   name: string;
//   protected grade: number;

//   constructor(name: string, grade: number) {
//     this.name = name;
//     this.grade = grade;

//   }

//   getGrade(): number {
//     return this.grade;
//   }
// }

// class HighSchoolStudent extends Student {
//   constructor(name: string, grade: number) {
//     super(name, grade);
//   }

//   public printGrade() {
//     console.log(`학년: ${this.grade}`);
//   }

//  public printGrade2() {
//     console.log(`학년: ${this.getGrade()}`);
// }
// }
// const s = new HighSchoolStudent('손흥민', 1)
// s.grade = 2 //error


// //=========Generics(제네릭)============
// function getNumber(value: number): number {
//     return value;
// }
// function getString(value: string): string {
//     return value;
// }

// function getSimple<T>(value: T): T {
//   return value;
// }

// const result = getSimple<number>(1);
// console.log(result);

// const result1 = getSimple<string>('손흥민');
// console.log(result1);
// const result2 = getSimple(true);
// console.log(result2);


// //=================================

// function getBoolean(bool: boolean) {
//   return bool;
// }
//                   //(arr: Array<string>) 가능
// function getArray(arr: string[]) {
//   return arr;
// }
// function getObject(obj: {name:string}) {
//   return obj;
// }
// function getValue<T>(value: T): T {
//   return value;
// }
// getValue(true);
// getValue<string[]>(['1']);
// getValue({name:'손흥민'})

//제네릭-interface

// interface Box<T> {
//   value: T;
// }
// const numberBox: Box<number> = {
//   value: 10,
// };

// const stringBox: Box<string> = {
//   value: 'hello',
// };

// interface Box<T, U > {
//   value: T;
//   width: U;
// }

// const numberBox: Box<number, string> ={
//   value: 10,
//   width: "5"
// };

// const stringBox: Box<string, string> = {
//   value: 'hello',
//   width: "3"

// };

//===제네릭-interface===

// interface ApiResponse<T> {
//   data: T;
//   status: number;
// }

// const res: ApiResponse<string> ={
//   data: 'success',
// status: 200,
// };
// interface List<T> {
// items: T[];
// }

//============ 제네릭-Type제한 ===========
//==ength 속성이 있는 타입만 허용==
// function printLength<T extends {length: number}>(value: T) {
//   console.log(value.length);
// }

// printLength('hello');
// printLength([1, 2, 3]);
// printLength({ length: 3, name: '손흥민' });
// printLength(123); //에러발생

////특정 타입만 허용

// function logValue<T extends string | number>(value: T) {
// console.log(value);
// }
// logValue('hi');
// logValue(10);
// logValue(true);


// 
//객체 속성 제한 

//객체 속성 제한
// function printName<T extends Person>(obj: T) {
// console.log(obj.name);
// }
// printName({ name: '손흥민' });
// printName({ name: '손흥민', age: 30 });
// printName({ age: 30 });//에러발생

//키 제한

// function getProperty<T, K extends keyof T>(obj:T, key:K) {
//     return obj[key];
// }
// const user = { name: "손흥민", age: 30};

// getProperty(user, "name");
// getProperty(user, "age");
// getProperty(user, "job"); // 에러 발생 


