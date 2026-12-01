import MyNav from './components/MyNav'
import Welcome from './components/Welcome'
import BookList from './components/BookList'
import MyFooter from './components/MyFooter'

// App è il padre: decide quali componenti compaiono e in che ordine
const App = () => (
  <>
    <MyNav />
    <main>
      <Welcome />
      <BookList />
    </main>
    <MyFooter />
  </>
)

export default App
