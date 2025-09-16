let page;

beforeEach(async () => {
  page = await browser.newPage();
});
afterEach(() => {
  page.close();
});
describe("Github team page tests", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/team",{waitUntil:'load'});
  });
  test("The h1 header content'", async () => {
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector('h1');
    const title2 = await page.title();
    expect(title2).toEqual('GitHub · Build and ship software on a single, collaborative platform · GitHub');
  }, 5000);
    
  test("The first link attribute", async () => {
    const actual = await page.$eval("a", link => link.getAttribute('href') );
    expect(actual).toEqual("#start-of-content");
  },4000);

  test("The page contains Get started with Team button", async () => {
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, link => link.textContent);
    expect(actual).toContain("Get started with Team")
  }, 5000);
});

describe("Github security pages test", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/security",{waitUntil:'load'});
  });  
  test("The h1 header content'", async () => {
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector('h1');
    const title2 = await page.title();
    expect(title2).toEqual('GitHub · Build and ship software on a single, collaborative platform · GitHub');
  }, 5000);
  test("The page contains Search button", async () =>{
    const searchBtnSelector = await page.locator("button[placeholder='Search or jump to...']").click;
    const actual = await page.locator(".search-suggestions");
    expect(actual).visible;
    }, 5000);
  test("The page contains Powerful security, designed for developers title", async () =>{
  const actual = await page.$eval('#hero-section-brand-heading', el => el.textContent);
  expect(actual).toEqual('Powerful security, designed for developers');
  });
});