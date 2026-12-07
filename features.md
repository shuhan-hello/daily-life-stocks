There are six groups now. Housing stays. AI and quantum computing are each their own group, with 10 companies in every group.

Button	English	Who goes here
食
Food
Companies that make food or drinks
衣
Clothing
Companies that make clothes or shoes
住
Housing
Companies whose main job is homes
行
Transport
Companies that move people or goods
AI
AI
Companies whose main job is AI chips, AI software, or AI tools
量子
Quantum
Companies whose main job is quantum computers
That is 60 companies: 6 groups × 10 names.

How a company picks a group
A company goes in the group that matches its main job. A big company that only has a small quantum lab stays out of the quantum list. A company whose whole business is quantum computers goes in 量子.

Biggest still means market value, ranked inside that one group. You still type every name by hand. Each row still shows rank, name, ticker, country, and one short line about what they do.

The quantum list is the hard one. Fewer companies sell only quantum computers, and some famous ones have no stock ticker. When you fill in the names, check that each one has a ticker. Smaller companies are fine on that list.

What stays the same
The site is still one page called Daily Life Stocks 生活股. It still uses four files:

File	Job
index.html
The page: title, six buttons, and an empty box for the list
style.css
The look. On a computer the buttons can sit in two rows of three. On a phone they stack.
data.js
The facts: six groups, ten companies each
app.js
The click behavior: the button you pick fills the list
The page still opens on 食 Food so the list is never empty.

Build order
Make the page with six buttons and a pretend list.
Put two test companies in data.js.
Make every button swap the list.
Fill in all 60 companies, and check the quantum tickers.
Click all six buttons and confirm each list shows 10 names.
Say when you want the company names chosen, or switch to Agent mode when you want step 1 built.


There are 11 groups now. Energy, wind, solar, electricity, and oil are each their own button, with 10 companies on every list. That is 110 companies.

Button	English	Who goes here
食
Food
Companies that make food or drinks
衣
Clothing
Companies that make clothes or shoes
住
Housing
Companies whose main job is homes
行
Transport
Companies that move people or goods
石油
Oil
Companies whose main job is oil and gas
风电
Wind
Companies whose main job is wind turbines or wind farms
光伏
Solar
Companies whose main job is solar panels or solar farms
电力
Electricity
Companies that deliver electricity to homes and businesses
能源
Energy
Companies that work across more than one of those, or in another kind of power, such as nuclear or batteries
AI
AI
Companies whose main job is AI chips, AI software, or AI tools
量子
Quantum
Companies whose main job is quantum computers
Wind, solar, electricity, and oil are all kinds of energy. The 能源 list is only for companies that do not fit just one of those four buttons. A company still goes on one list: the list that matches its main job.

Oil companies are usually the biggest. Wind and solar lists will include smaller companies. That is fine. Biggest still means market value inside that one group.

How the page is organized
The page stays one page. Eleven buttons are easier to read in three rows:

Daily life: 食, 衣, 住, 行
Power: 石油, 风电, 光伏, 电力, 能源
Technology: AI, 量子
The page still opens on 食 Food. Each row still shows rank, name, ticker, country, and one short line about what they do.

Files
The same four files do the job. data.js is the file that grows. It holds 11 groups of 10 companies.

File	Job
index.html
Title, three rows of buttons, and an empty box for the list
style.css
The look, including the three button rows
data.js
All 110 companies
app.js
Fills the list when a button is clicked
Build order
Make the page with all 11 buttons and a pretend list.
Put two test companies in data.js.
Make every button swap the list.
Fill one group at a time until all 110 names are in. Check that each company has a ticker.
Click all 11 buttons and confirm each list shows 10 names.
Say when you want the names chosen, or switch to Agent mode when you want step 1 built.


Build the page you can see first.

Make index.html and style.css only. Put the title Daily Life Stocks 生活股 at the top, then the 11 buttons in three rows, then a pretend list of 2 companies. The buttons do not have to work yet. Opening the file in a browser and seeing that page is the goal.

Do that before data.js, before app.js, and before the real 110 companies. A page you can look at tells you the buttons and the list fit. The click behavior is the next feature, after this page looks right.

When you want it built, switch to Agent mode and say to start with the visible page.