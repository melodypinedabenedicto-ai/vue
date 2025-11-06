import Vue from '../index'

// Test case for issue #12427: `this` type inference doesn't work in `data` method

Vue.component('test-component', {
  props: {
    msg: String
  },
  data(): { hellStringType: string; hellNumberType: number; hellInvalid: string } {
    return {
      hellStringType: this.getNumber(), // should fail - type mismatch
      hellNumberType: this.getNumber(), // should pass
      hellInvalid: this.buildSomethingElse() // should fail - method doesn't exist
    }
  },
  methods: {
    getNumber(): number {
      return 42
    }
  }
})

// Another test case with explicit return type
Vue.component('test-component-2', {
  props: {
    count: Number
  },
  data() {
    // this.count should be accessible and typed as number | undefined
    const doubled = this.count ? this.count * 2 : 0
    
    // this.increment should be accessible
    this.increment()
    
    return {
      localCount: doubled
    }
  },
  methods: {
    increment() {
      // method body
    }
  }
})
