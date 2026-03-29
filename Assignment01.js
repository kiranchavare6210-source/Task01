const {Builder, Browser, until}= require('selenium-webdriver');

async function Debugeelement() {
    let driver = await new Builder().forBrowser(Browser.CHROME).build();
    try{
        await driver.get('http://www.example.com/login-page');
        await driver.manage().window().maximize();
        let submitbutton= await driver.wait(until.elementLocated(By.xpath("//button[text()='submit']")),1000);
        await driver.wait(until.elementIsVisible(submitbutton),1000);
        await driver.wait(until.elementLocated(submitbutton),1000);
        await submitbutton.click();
        console.log("SubmitButton Click Successfully");
        }

        catch(error){
            console.log("error Occured");
        }
        finally{
            await driver.quit();

        }
    }
     Debugeelement();
    
