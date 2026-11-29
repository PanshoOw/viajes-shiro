import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { construirUrlApi } from '../utils/urlApi.js'

const httpLink = new HttpLink({
  uri: construirUrlApi('graphql')
})

export const apolloClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache()
})