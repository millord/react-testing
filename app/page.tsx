import PracticeComponent from './components/basic-book/2-part/PracticeComponent';
import FetchVanilla from './components/advanced-book/6-part/Vanila';
import LifeCycle from './components/basic-book/3-part/LifeCycle';
import FetchAxios from './components/advanced-book/6-part/Axios';
import FetchExamplePost from './components/advanced-book/6-part/Vanilla.POST';
import FetchExampleAxiosPost from './components/advanced-book/6-part/Axios.POST';
import FetchVanillaWithHeaders from './components/advanced-book/6-part/VanillaHeaders';

export default function Home() {
  return (
    <div>
      <h1>Main Page</h1>
      <PracticeComponent />
      <LifeCycle />
      {/* <FetchVanilla /> */}
      {/* <FetchExamplePost /> */}
      {/* <FetchExampleAxiosPost /> */}
      <FetchVanillaWithHeaders />
    </div>
  );
}
