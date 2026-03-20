// Task 3: Stock Replenishment Check
// Before placing the weekly supply order, the manager wants to avoid over-ordering ingredients
// that are already well-stocked. They need a list of every ingredient with a stock level
// of 100 or more so those can be deprioritised in this week's order.
//
// Hint: Write a query to find all ingredients in the ingredients collection that have a stock_level of 100.00 or more.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task3_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// โจทย์ต้องการรายการวัตถุดิบทั้งหมดที่มี stock level ตั้งแต่ 100 ขึ้นไป
// ดังนั้นต้องใช้ข้อมูลจาก collection ingredients
// ฟิลด์ที่เกี่ยวข้องคือ name และ stock_level
// เนื่องจาก stock_level ถูกเก็บเป็น Decimal128
// จึงจะใช้ find() ร่วมกับ $gte เพื่อกรองวัตถุดิบที่มี stock_level
// มากกว่าหรือเท่ากับ 100.00
// แล้วแสดงเฉพาะ name และ stock_level

use("chrome-burger-db"); //เลือกใช้ฐานข้อมูล chrome-burger-db

db.getCollection("ingredients").find(
  {
    stock_level: { $gte: Decimal128("100.00") }
  },
  {
    name: 1,
    stock_level: 1,
    _id: 0
  }
)