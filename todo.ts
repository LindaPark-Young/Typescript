
// //==== typescript  회원가입 ====
//Dom으로 연결해봐라

// interface Todo {
//     id: number;
//     text: string;
//     completed: boolean;
// }

// class TodoApp {
      
//                // Array<Todo> 
//    private todos:Todo [] = [];
//    private nextId:number = 1; 
//   constructor(){}
//     // 할 일 추가

//     addTodo(text:string){
//         const todo: Todo  ={id: this.nextId++,text,completed: false};
//         this.todos.push(todo);
//     }    

  
//     listTodos() {
//         console.log('📌 Todo List');
//         this.todos.forEach((todo) => {
//              console.log(`[${todo.completed ? '✔' : ' '}](${todo.id}) ${todo.text}`);
//             });
//         }

//     toggleTodo(id:number) {
//         const todo = this.todos.find((todo) => todo.id === id);
//         if (todo) {
//            todo.completed = !todo.completed;
//          }     
//     }
   
//      removeTodo(id:number) {
//         this.todos = this.todos.filter((todo) => todo.id !== id);
//     }
  
// }
//    const app: TodoApp = new TodoApp();
//    app.addTodo('밥먹기');
//    app.addTodo('운동하기');
//    app.addTodo('청소하기');
//    app.addTodo('잠자기');
//    app.listTodos();
//    app.toggleTodo(1);
//    app.listTodos();
//    //app.removeTodo(2);
//    app.listTodos();




   //==== typescript  영화 블로그 =======
   

 interface Movie {
    title:string;
    
 }
 interface MovieInfo {
    articleList: Movie[];
 }

 interface RankInfo {
    title: string;
    rank: number;
 }

 // 1. 데이터 가져오기(fetch)
async function fetchMovieData(url: string):Promise<MovieInfo>{
   const response = await fetch(url);
   if (!response.ok) {
       throw new Error('요청에 실패. 상태 코드: ' + response.status);
     }
     const data:MovieInfo = await response.json();
     return data;
}

// 2. 데이터 검증
function validateMovieData(data:MovieInfo):void {
   if (!data.articleList || data.articleList.length === 0) {
     throw new Error('데이터가 없습니다.');
     }
}

// 3. 영화 정보 추출
function extractMovieInfos(articleList:Array<Movie>):Array<RankInfo> {
    return articleList.map((article, idx) => ({
        title: article.title,
        rank: idx + 1,
    }));
}
// 4. 영화 출력
function displayMovies(movieInfos:Array<RankInfo>) {
   for (const movie of movieInfos) {
      console.log(`[${movie.rank}위] ${movie.title}`);
    }
}
const url ='http://raw.githubusercontent.com/wapj/jsbackend/main/movieinfo.json';
//실행함수
async function movies():Promise<void> {
   try {
   const data = await fetchMovieData(url);
   validateMovieData(data);
   const movieInfos = extractMovieInfos(data.articleList);
   displayMovies(movieInfos);
} catch (err:unknown) {
  if(err instanceof Error){
    console.error('에러 발생:', err.message);
  }else{
    console.error('알수없는 에러 발생');
  }

}
}
movies();