# flagShipFaceOffDemoStorePlayWrightTS

PlayWright test suite on basec demo web e-commerce app functionality (add product(s) to cart / favorites -> checkout feature isn't present in this app). The test suite captures screenshots at the end of test case run (for logging purposes). The PlayWright also generates HTML reports at the end of each test run.

#Tech Requirements:
 
 1.Node.js (20.x and above)

 2.PlayWright 1.55 or above
 
 3.IntelliJ IDEA (or another IDE)

#Setup

1. Clone this repository into IntelliJ (or other IDE) workspace folder (or wherever the project can be launched by the IDE).
2. Open the IDE and open the project folder.
3. Install Node.js.
4. Make sure JavaScript/TypeScript plugins are enabled in the IDE.
5. Install and configure PlayWright (enter in IDE terminal: npm init playwright@latest).
6. Run the test suite (in-terminal) on the IDE with npx playwright test

## Test Case List

//Add Single Home Page Product To Cart Tests

1.	//Test 001 -> add single home page ("Galaxy S25 Ultra") product to cart test
2.	//Test 001a -> add single home page ("Galaxy S25 Ultra") product twice to cart test

//Add Multiple Home Page Products To Cart Test

1.	//Test 001b -> add multiple home page ("iPhone 16 Pro Max", "Magic V3", "14 Ultra") products to cart test

//Add Single Home Page Product To Favorites Test

1.	//Test 002 -> add single home page ("Find N5") product to favorites test

//Log Single Home Page Product In Shopping Cart Test

1.	//Test 003 -> log single("Galaxy S25 Ultra") product in shopping cart test

//Log Multiple Home Page Products In Shopping Cart Test

1.	//Test 003a -> log multiple home page ("iPhone 16 Pro Max", "Magic V3", "14 Ultra") products in shopping cart test

//Log Single Home Page Product In Favorites Page Test

1.	//Test 004 -> log single home page ("Find N5") product in favorites page test

//Log Multiple Home Page Products In Favorites Page Test

1.	//Test 004a -> log multiple home page ("Galaxy Z Fold6", "OnePlus 13", "Pixel 9 Pro") products in favorites page test

//Remove Single Home Page Product From Shopping Cart Test

1.	//Test 005 -> remove single("Galaxy S25 Ultra") product from shopping cart test

//Remove Set Home Page Products From Favorites Page Test

1.	//Test 005a -> remove set home page ("OnePlus 13", "Pixel 9 Pro") products from favorites page test


