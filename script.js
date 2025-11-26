// ชี้ไปที่ element ที่ต้องการแล้วเก็บไว้ในตัวแปร
const diceDisplay = document.getElementById("diceDisplay");
const rollButton = document.getElementById("rollButton");
const historyList = document.getElementById("historyList");
const noHistoryMessage = document.getElementById("noHistoryMessage"); // ถ้าไม่มีข้อมูลจะเก็บเป็น null

// svg
const dotPositions = { // object
  1: [{ cx: 50, cy: 50 } ], // array
  2: [ // array
    { cx: 25, cy: 25 }, // object
    { cx: 75, cy: 75 }, // object
  ],
  3: [
    { cx: 25, cy: 25 },
    { cx: 50, cy: 50 },
    { cx: 75, cy: 75 },
  ],
  4: [
    { cx: 25, cy: 25 },
    { cx: 75, cy: 25 },
    { cx: 25, cy: 75 },
    { cx: 75, cy: 75 },
  ],
  5: [
    { cx: 25, cy: 25 },
    { cx: 75, cy: 25 },
    { cx: 50, cy: 50 },
    { cx: 25, cy: 75 },
    { cx: 75, cy: 75 },
  ],
  6: [
    { cx: 25, cy: 25 },
    { cx: 75, cy: 25 },
    { cx: 25, cy: 50 },
    { cx: 75, cy: 50 },
    { cx: 25, cy: 75 },
    { cx: 75, cy: 75 },
  ]
};

// สร้าง function เพื่อสร้างรูปภาพ
function createDiceSVG(value)
{
    const dots = dotPositions[value] || dotPositions[1]; // set default to svg 1

    // .map เป็น function ที่เอาไว้ใช้เรียกเพื่อเอาของใน array เพราะ dotPositions เก็บของในรูปแบบ array
    // ประกาศ function ใน ((รับค่าอะไร) => `return เป็นอะไร`)
    // เอาตัวแปร d ไปหาของข้างใน array ที่มีค่า cx และ cy อยู่
    // .join("") เพื่อให้เชื่อมเป็น string อันเดียว
    // d คือ parameter ที่ .map ส่งมาให้ มันคือ object แต่ละตัวที่ .map ส่งค่ามาให้

    /* เริ่มต้น dots จะไปรับค่ามาจาก dotPositions ถ้าไม่มีค่า default คือ 1 (array เลขที่ 1 ที่เราสร้างไว้ มี 1 object)
    ต่อมามี circles ไปรับค่าจาก array ที่ 1.map นั่นคือใน array 1 มีข้อมูลอะไรอยู่ในนั้นบ้างแล้ว (ข้อมูลใน array คือ object) .map จะทำการ loop ข้อมูลออกมาทุกตัวแล้วใส่ลงไปใน parameter d เพื่อให้ส่งค่าต่อไปที่
    cx หรือ cy ตามค่าที่เก็บอยู่ใน array ของ dotPositions แล้ว .join("") เพื่อเชื่อมให้เป็น string เดียวกันใน 1 svg tag */
    const circles = dots.map((d) => `<circle cx = "${d.cx}" cy = "${d.cy}" r = "10" fill = "#F5A9B8"></circle>`).join("");

    // คำสั่งวาด svg จะต้องอยู่ใน html tag
    return `
    <svg viewbox = "0 0 100 100" class = "w-full h-full">
    <rect width = "100" height = "100" rx = "15" ry = "15" fill = "#333"></rect>
    ${circles}
    </svg>
    `;
}

// console.log(createDiceSVG(2));

// เพิ่ม roll เข้าไปใน history (เพิ่มแทรกเข้าไปใน element)
function addRollToHistory (result)
{
  // ถ้ามี noHistoryMessage จะให้ remove ออกไป ถ้าไม่มีจะเป็น false (null) และจะไม่ทำ if นี้
  if (noHistoryMessage)
  {
    noHistoryMessage.remove();
  }

  // สร้าง div
  const item = document.createElement("div");
  // กำหนดให้ div นี้มี classname ของ tailwind เมื่อเอามารวมกัน มันคือการสร้างชื่อ class ให้ div นั้น
  item.className = "flex items-center justify-between py-2 border-b border-gray-200 text-gray-700";

  // ใช้ OOP มาช่วยในการทำงาน
  const now = new Date(); // เป็นการถาม JS ว่าตอนนี้กี่โมงหรือวันไหนแล้ว java ลูกรัก
  // กำหนด date format ที่เราต้องการใช้
  const time = now.toLocaleTimeString([], /* [] คือ default format กับเครื่องของแต่ละ user ที่เข้ามาใช้งาน (เป็น best practice ด้วยนะ ใครเข้าจากเครื่องที่ set ไว้แบบไหนก็จะเป็นตามนั้นแหละ) เพื่อบอกว่าจะเป็นโซนเวลาแบบไหน en-US, en-UK การแสดงผลวันเดือนไม่เหมือนกัน */
  {
    hour: "2-digit",
    minute: "2-digit"
  });

  // จะใส่ของเข้าไปใน HTML (ใช้เพื่อเพิ่ม html tag เข้าไปใน element ที่เราต้องการ เช่นเพิ่ม tag span ใน div)
  // สามารถใส่ได้หลาย element ใน tag เดียว
  item.innerHTML = `<span class="font-medium">Roll: ${result}</span><span class="text-gray-500 text-sm">${time}</span>`;
  // .prepend() คือให้ของใหม่แทรกอยู่ข้างบน (หน้า)
  // .append() คือให้ของใหม่แทรกอยู่ข้างล่าง (ท้าย)
  historyList.prepend(item);

  // ตรวจว่า historyList มีลูก (item) ที่สร้างขึ้นมากี่อันแล้ว
  if (historyList.children.length > 10)
  {
    historyList.lastChild.remove(); // ลบลูกของ historyList ตัวสุดท้ายออกไป
  }
}

function rollDice()
{
  // ปิดปุ่มไม่ให้กดแล้ว
  rollButton.disabled = true;
  // set property ให้ class นี้ โดย classList และ add คือสั่งเพิ่มของเข้าไป (ในที่นี้คือสั่ง add classList ลงไปใน diceDisplay)
  // มันคือการสร้าง class ใหม่เลย
  diceDisplay.classList.add("animate-shake");

  // classList เอาไว้แก้ไข class
  // className เอาไว้แก้ไขเนื้อหาใน class

  let count = 0;

  // เป็นการทำ asyschronous เพื่อให้ code สามารถทำงานได้พร้อมกันทั้งหมด
  const interval = setInterval(() => {
    // 0 -> 6 ยังไม่ + 1 ต้อง + 1 ด้วย
    // .floor คือปัดลงให้เป็นเลขจำนวนเต็ม
    // 1 -> 6 เอา 6 ด้วย
    const temp = Math.floor(Math.random() * 6) + 1
    
    // .innerHTML คือยัดของเข้าไปใน element นี้
    diceDisplay.innerHTML = createDiceSVG(temp)

    // ต้องการ random 10 ครั้ง ถ้าเกินนี้ if จะเป็นจริง
    // ++count คือ + 1 ให้ count ก่อนแล้วค่อยเอาไปใช้
    if (++count >= 10)
    {
      // ทำให้ loop interval นี้หยุด
      clearInterval(interval);
      // สุ่มเหมือนเดิม
      const final = Math.floor(Math.random() * 6) + 1;
      // เอาไปใส่ไว้ในการสร้างลูกเต๋า อันนี้เลขของจริงละ
      diceDisplay.innerHTML = createDiceSVG(final);
      // ยกเลิกการสั่น
      diceDisplay.classList.remove("animate-shake");
      // เปิดปุ่มให้กดได้อีกครั้ง
      rollButton.disabled = false;
      // เพิ่มประวัติ
      addRollToHistory(final);
    }
  }, 100);
  // ทำงานตาม 100 ms
}

// เพิ่ม event การกดปุ่ม ว่าถ้ามีคน click แล้วจะทำให้ทำอะไร นั่นคือ rollDice
rollButton.addEventListener("click", rollDice);

// ตั้ง default ของการวาดเอาไว้เพื่อให้แสดงหน้า 1 บนลูกเต๋า
diceDisplay.innerHTML = createDiceSVG(1);