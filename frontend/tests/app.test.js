import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HomeView from '../src/views/HomeView.vue'
import http from '../src/api/http'

describe('frontend foundation', () => {
  it('renders the home view', () => {
    const wrapper = mount(HomeView)
    expect(wrapper.text()).toContain('MyPortfolio')
  })

  it('configures the API client for Sanctum cookie auth', () => {
    expect(http.defaults.baseURL).toBe('/api/v1')
    expect(http.defaults.withCredentials).toBe(true)
    expect(http.defaults.withXSRFToken).toBe(true)
  })
})
