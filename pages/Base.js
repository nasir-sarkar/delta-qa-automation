class Base {
    
    constructor(page){
        this.page = page;
    }

  async pageOpen(url){
    await this.page.goto(url);
    await this.page.setViewportSize({width: 1920, height: 1080});
  }

  async clickElement(data){
    await data.click();
  }
}

export {Base};
