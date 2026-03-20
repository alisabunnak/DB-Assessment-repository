// Task 3 Bonus: Staff Performance Review
// At the end of the month, the owner wants to reward the hardest-working cashiers.
// To decide fairly, they want to see how many orders each staff member has processed,
// with the busiest staff member appearing at the top of the list.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write an aggregation query on the orders collection to count the number of orders
// per staff member. Each order embeds the staff member's first and last name directly.
// The result should show each staff member's full name and their total order count,
// ordered by the count in descending order.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
//

use("chrome-burger-db"); //เลือกฐานข้อมูล chrome_burger เพื่อทำงานกับ collection ที่เกี่ยวข้อง

db.ingredients.aggregate([ //เริ่มต้นการใช้ aggregate กับ collection ingredients
  {
    $lookup: { //ใช้ $lookup เพื่อเชื่อม collection ingredients กับ suppliers
      from: "suppliers", //ระบุ collection ที่จะเชื่อมคือ suppliers
      localField: "supplier_id", //ระบุฟิลด์ใน collection ingredients ที่ใช้เชื่อมคือ supplier_id
      foreignField: "_id", //ระบุฟิลด์ใน collection suppliers ที่ใช้เชื่อมคือ _id
      as: "supplier_info" //ระบุชื่อฟิลด์ใหม่ที่จะเก็บข้อมูลที่เชื่อมมาจาก suppliers ว่า supplier_info
    }
  },
  {
    $unwind: "$supplier_info" //ใช้ $unwind เพื่อแยกข้อมูลใน supplier_info ออกมาเป็นเอกสารแยกกัน
  },
  {
    $match: {
      "supplier_info.name": "Freshest Farm Produce" //ใช้ $match เพื่อกรองเฉพาะเอกสารที่ supplier_info.name เท่ากับ 'Freshest Farm Produce'
    }
  },
  {
    $project: { //ใช้ $project เพื่อเลือกเฉพาะฟิลด์ที่ต้องการแสดงคือ name ของวัตถุดิบ และไม่แสดง _id
      _id: 0,// ไม่แสดง _id
      name: 1 //แสดงเฉพาะฟิลด์ name ของวัตถุดิบ
    }
  }
])