// Task 1: Budget Meal Deal
// The owner wants to introduce a budget-friendly meal deal promotion and needs to identify
// which menu items could be included. To qualify, an item must be priced under $10.00,
// so they can offer good value without cutting too deep into margins.
//
// Hint: Write a query to find all menu items in the menu_items collection that have a price less than 10.00.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task1_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// โจทย์ต้องการหาเมนูที่มีราคาต่ำกว่า 10.00 ดอลลาร์
// ดังนั้นต้องใช้ข้อมูลจาก collection menuitems
// จะใช้ find() เพื่อค้นหาเอกสารที่มีราคาไม่ถึง 10.00
// แล้วจะแสดงเฉพาะชื่อเมนูและราคา

use("chrome-burger-db"); //เลือกใช้ฐานข้อมูล chrome-burger-db

db.menu_items.find(
{
price: { $lt: Decimal128("10.00") } //เงื่อนไขที่ต้องการคือ price ต้องน้อยกว่า 10.00 โดยใช้ $lt (less than) และใช้ Decimal128 เพื่อให้แน่ใจว่าเปรียบเทียบเป็นตัวเลขทศนิยม
},
{
name: 1, //กำหนดให้แสดงเฉพาะ name และ price โดยไม่แสดง _id
price: 1, //กำหนดให้แสดงเฉพาะ name และ price โดยไม่แสดง _id
_id: 0 //กำหนดให้ไม่แสดง _id
}
);


