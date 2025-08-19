function openFeatures() {
  var Allelems = document.querySelectorAll('.elem');
  var fullElemPage = document.querySelectorAll('.fullElem')
  var allfullelemsbackbtn = document.querySelectorAll('.fullElem .back')


  Allelems.forEach(function (elem) {
    elem.addEventListener('click', function () {
      fullElemPage[elem.id].style.display = 'block'
    })
  })
  allfullelemsbackbtn.forEach(function (back) {
    back.addEventListener('click', function () {

      fullElemPage[back.id].style.display = 'none'
    })

  })
}
openFeatures()

function todolist() {

  let form = document.querySelector('.addTask form');
  let taskInput = document.querySelector('.addTask form #task-input');
  let taskdetailsInput = document.querySelector('.addTask form textarea');
  let taskCheckbox = document.querySelector('.addTask form #check');

  var curenttask = []
  if (localStorage.getItem('curenttask')) {
    curenttask = JSON.parse(localStorage.getItem('curenttask'))
  } else {
    console.log('hello');

    localStorage.setItem('curenttask', curenttask)
  }

  function rendertask() {

    var allTask = document.querySelector('.allTask')
    let sum = ''

    curenttask.forEach(function (elem, idx) {
      sum += ` <div class="task">
            <h5>${elem.task}<span class=${elem.imp}>imp</span></h5>
            <button id=${idx} >Mark as a Complited!</button>
        </div>`
    })
    console.log(sum);
    allTask.innerHTML = sum
    localStorage.setItem('curenttask', JSON.stringify(curenttask))

    document.querySelectorAll('.task button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        curenttask.splice(btn.id, 1)
        rendertask()
      })
    })
  }
  rendertask();

  form.addEventListener('submit', function (e) {
    e.preventDefault()

    curenttask.push(
      {
        task: taskInput.value,
        details: taskdetailsInput.value,
        imp: taskCheckbox.checked
      }
    )
    rendertask();

    taskInput.value = " "
    taskdetailsInput.value = " "
    taskCheckbox.checked = false
  })
}
todolist()


function dailyPlanner() {
  var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {}

  var dayplanner = document.querySelector('.day-Planner')

  var hours = Array.from({ length: 18 }, (elem, idx) => `${6 + idx}:00 - ${7 + idx}:00`

  )


  var wholedaysum = ''

  hours.forEach(function (elem, idx) {
    var saveddata = dayPlanData[idx] || ''

    wholedaysum = wholedaysum + `  <div class="day-Planner-time">
                    <p>${elem}</p>
                    <input type="text" name=""  placeholder="......" id="${idx}" value= ${saveddata}>
                </div>`


  })

  dayplanner.innerHTML = wholedaysum

  var dayplannerInput = document.querySelectorAll('.day-Planner input')

  dayplannerInput.forEach(function (elem) {
    elem.addEventListener('input', function () {
      console.log('jeelp');

      dayPlanData[elem.id] = elem.value
      localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData))

    })

  })
}
dailyPlanner()

// function quotes(){
//  var motivationQuote = document.querySelector('.motivation-2 h1')
// var motivationAuthor = document.querySelector('.motivation-3 h2')
// async function fetchQuote(){
// let response = await fetch('https://dummyjson.com/quotes/random')
// let data = await response.json()
// motivationQuote.innerHTML = data.content
// motivationAuthor.innerHTML = data.author
// }
// fetchQuote()
// }

// quotes()



function Quote() {
  let quote = document.querySelector(".motivation-2 h1")
  let author = document.querySelector(".motivation-3 h2")

  async function fetchQuote() {
    let response = await fetch("https://dummyjson.com/quotes/random")
    let data = await response.json()
    quote.innerHTML = data.quote
    author.innerHTML = "-" + data.author
  }
  fetchQuote();
}
Quote()


function PomodoroTimer() {
  let timer = document.querySelector('.pomotimmer h1')
  var Startbtn = document.querySelector('.pomotimmer .start-timmer')
  var pousebtn = document.querySelector('.pomotimmer .pouse-timmer')
  var resetbtn = document.querySelector('.pomotimmer .reset-timmer')
  var work = document.querySelector(' .pomotimmer .Worksesion')
  var worktext = document.querySelector('.Worksesion h6')
  isWorksession = true

  let totalSeconds = 1500
  let timeinterval = null

  function UpdateTime() {
    let minutes = Math.floor(totalSeconds / 60)
    let seconds = totalSeconds % 60
    timer.innerHTML = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart('2', '0')}`

  }
  UpdateTime()

  function starttimer() {
    clearInterval(timeinterval)

    if (isWorksession) {

      timeinterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--
          UpdateTime()
        } else {
          isWorksession = false
          clearInterval(timeinterval)
          timer.innerHTML = '05:00'
          work.style.backgroundColor = "var(--green)"
          worktext.innerHTML = 'Take a Break'
          totalSeconds = 5 * 60

        }
      }, 1000);
    } else {

      timeinterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--
          UpdateTime()
        } else {
          isWorksession = true
          clearInterval(timeinterval)
          timer.innerHTML = '25:00'
          work.style.backgroundColor = 'var(--blue)'
          worktext.innerHTML = 'worksesion'
          totalSeconds = 25 * 60
        }
      }, 1000);
    }
  }

  function pousetimer() {
    setTimeout(() => {

    },);
  }
  function pousetimer() {
    clearInterval(timeinterval)
  }
  function resettimer() {
    clearInterval(timeinterval)
    totalSeconds = 25 * 60
    UpdateTime()
  }
  Startbtn.addEventListener('click', starttimer)
  pousebtn.addEventListener('click', pousetimer)
  resetbtn.addEventListener('click', resettimer)


}
PomodoroTimer()

let apikey = '98987d69e81c4463bba131741252605'


           function weather() {

    let apikry = '98987d69e81c4463bba131741252605'


    var place = document.querySelector('.header1 h3')
    var dayTime = document.querySelector(".header1 h1")
    var dateOfday = document.querySelector(".header1 h2")
    var temp = document.querySelector(".header2 h1")
    var condition = document.querySelector(".header2 h4")
    var heatIndex = document.querySelector(".header2 .heatIndex")
    var humidity = document.querySelector(".header2 .humidity")
    var wind = document.querySelector(".header2 .wind")

let location = prompt("Enter your location")
    let city = location
    async function getData() {
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apikry}&q=${city}&aqi=no`);
        const data = await response.json();
        place.innerHTML = `${data.location.name} (${data.location.region})`

        temp.innerHTML = `${data.current.temp_c}°C`
        condition.innerHTML = `${data.current.condition.text}`
        wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`
        humidity.innerHTML = `Humidity: ${data.current.humidity}%`
        heatIndex.innerHTML = `Heat Index: ${data.current.heatindex_c}%`

    }

    getData();



    function dateTime() {
        let dayOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
        let date = new Date()
        let hours = date.getHours()
        let minutes = date.getMinutes()
        let seconds = date.getSeconds()
        if (hours > 12) {
            dayTime.innerHTML = `${dayOfWeek[date.getDay()]}, <br> ${(hours - 12).toString().padStart(2, 0)}:${minutes.toString().padStart(2, 0)}:${seconds.toString().padStart(2, 0)} PM`
        } else {
            dayTime.innerHTML = `${dayOfWeek[date.getDay()]},<br> ${(hours).toString().padStart(2, 0)}:${minutes.toString().padStart(2, 0)}:${seconds.toString().padStart(2, 0)} AM`
        }
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        let day = date.getDate()
        let month = months[date.getMonth()] // Months are zero-based in JavaScript
        let year = date.getFullYear()
        dateOfday.innerHTML = `${day.toString().padStart(2, 0)} ${month} ${year}`
    }

    setInterval(() => {
        dateTime()
    }, 1000);

}

weather()

  // --pri: #D7C0AE;
  //   --sec: #321A0D;
  //   --tri: #e3ad2f;
  //   --tri2: #6e4924;

function theme() {
  var theme=document.querySelector('.theme')
 var rootEliment= document.documentElement

 var flag=0
theme.addEventListener('click', ()=>{


if(flag == 0){
  rootEliment.style.setProperty('--pri', '#DFD0B8')
rootEliment.style.setProperty('--sec', '#222831')
rootEliment.style.setProperty('--tri', '#948979')
rootEliment.style.setProperty('--tri2', '#393E46')
flag=1
}
 else if(flag == 1){
    rootEliment.style.setProperty('--pri', '#F5E8C7')
    rootEliment.style.setProperty('--sec', '#1A374D')
    rootEliment.style.setProperty('--tri', '#406882')
    rootEliment.style.setProperty('--tri2', '#6998AB')
    flag = 2

  }
else {
  rootEliment.style.setProperty('--pri', '#DFD0B8')
rootEliment.style.setProperty('--sec', '#321A0D')
rootEliment.style.setProperty('--tri', ' #e3ad2f')
rootEliment.style.setProperty('--tri2', '#6e4924')
flag=0
}
})
  
}
theme()

function addGoal() {
  const input = document.getElementById("goal");
  const list = document.getElementById("goalList");

  if (input.value.trim() !== "") {
    // li create
    const li = document.createElement("li");
    li.textContent = input.value;
    li.classList.add("goal-item"); // styling class

    // complete on click
    li.addEventListener("click", () => {
      if (!li.classList.contains("done")) {
        li.classList.add("done");
        li.innerHTML = `${input.value} <span style="color:green; font-weight:600;">✅ Completed</span>`;
        li.appendChild(del);
      } else {
        li.classList.remove("done");
        li.textContent = input.value;
        li.appendChild(del);
      }
    });

    // delete btn
    const del = document.createElement("button");
    del.textContent = "❌";
    del.classList.add("delete-btn");
    del.onclick = (e) => {
      e.stopPropagation();
      li.remove();
    };

    li.appendChild(del);
    list.appendChild(li);

    input.value = "";
  }
}

