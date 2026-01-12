import { Superhero } from '@/types/superhero';

// Action Types
export const GET_SUPERHEROS = 'GET_SUPERHEROS';
export const ADD_SUPERHERO = 'ADD_SUPERHERO';
export const DELETE_SUPERHERO = 'DELETE_SUPERHERO';

// Hardcoded Data - Use this in your reducer
export const superheroData: Superhero[] = [
  {
    id: '1',
    name: 'Superman',
    background: 'Last son of Krypton, raised in Smallville, now protects Metropolis',
    superpower: 'X-ray vision, heat vision, super strength, flight',
    avatar: 'https://ui-avatars.com/api/?name=Superman&background=0066cc&color=fff&size=200',
  },
  {
    id: '2',
    name: 'Batman',
    background: 'Billionaire Bruce Wayne who patrols Gotham City rooftops by night',
    superpower: 'Genius intellect, martial arts master, high-tech gadgets',
    avatar: 'https://ui-avatars.com/api/?name=Batman&background=1a1a1a&color=fff&size=200',
  },
  {
    id: '3',
    name: 'Wonder Woman',
    background: 'Amazonian princess Diana from the island of Themyscira',
    superpower: 'Super strength, Lasso of Truth, indestructible bracelets',
    avatar: 'https://ui-avatars.com/api/?name=Wonder+Woman&background=cc0000&color=ffd700&size=200',
  },
  {
    id: '4',
    name: 'Spider-Man',
    background: 'Peter Parker, Queens teenager bitten by a radioactive spider',
    superpower: 'Wall-crawling, web-slinging, spider-sense',
    avatar: 'https://ui-avatars.com/api/?name=Spider+Man&background=cc0000&color=0033cc&size=200',
  },
  {
    id: '5',
    name: 'Iron Man',
    background: 'Tony Stark, genius billionaire operating from Stark Tower NYC',
    superpower: 'Powered armor suit with flight, repulsor beams, AI assistant',
    avatar: 'https://ui-avatars.com/api/?name=Iron+Man&background=8B0000&color=ffd700&size=200',
  },
  {
    id: '6',
    name: 'Captain America',
    background: 'Steve Rogers, WWII super soldier frozen and revived in modern day',
    superpower: 'Peak human strength, vibranium shield, enhanced agility',
    avatar: 'https://ui-avatars.com/api/?name=Captain+America&background=0033cc&color=fff&size=200',
  },
  {
    id: '7',
    name: 'Thor',
    background: 'Norse God of Thunder from the realm of Asgard',
    superpower: 'Controls lightning, wields Mjolnir, superhuman strength',
    avatar: 'https://ui-avatars.com/api/?name=Thor&background=1a1a8c&color=fff&size=200',
  },
  {
    id: '8',
    name: 'Black Panther',
    background: 'King TChalla of Wakanda, protector of the vibranium nation',
    superpower: 'Vibranium suit, enhanced senses, peak human abilities',
    avatar: 'https://ui-avatars.com/api/?name=Black+Panther&background=1a1a1a&color=9966cc&size=200',
  },
  {
    id: '9',
    name: 'The Flash',
    background: 'Barry Allen, Central City forensic scientist struck by lightning',
    superpower: 'Super speed, time travel, speed force connection',
    avatar: 'https://ui-avatars.com/api/?name=The+Flash&background=cc0000&color=ffff00&size=200',
  },
  {
    id: '10',
    name: 'Aquaman',
    background: 'Arthur Curry, half-human king of the underwater city Atlantis',
    superpower: 'Underwater breathing, controls sea life, super strength',
    avatar: 'https://ui-avatars.com/api/?name=Aquaman&background=006666&color=ffd700&size=200',
  },
];

// ===========================================
// TODO: Implement Action Creators
// ===========================================

/**
 * TODO: Create action creator for getting superheros
 * Should return an action with type GET_SUPERHEROS
 */
export const getSuperheros = () => {
  // Implement this
};

/**
 * TODO: Create action creator for adding a superhero
 * Should return an action with type ADD_SUPERHERO and payload
 */
export const addSuperhero = (superhero: Omit<Superhero, 'id' | 'avatar'>) => {
  // Implement this
};

/**
 * TODO: Create action creator for deleting a superhero
 * Should return an action with type DELETE_SUPERHERO and payload (id)
 */
export const deleteSuperhero = (id: string) => {
  // Implement this
};

// ===========================================
// State
// ===========================================

export interface SuperheroState {
  superheros: Superhero[];
}

const initialState: SuperheroState = {
  superheros: [],
};

// Action Interfaces
interface GetSuperherosAction {
  type: typeof GET_SUPERHEROS;
}

interface AddSuperheroAction {
  type: typeof ADD_SUPERHERO;
  payload: Omit<Superhero, 'id' | 'avatar'>;
}

interface DeleteSuperheroAction {
  type: typeof DELETE_SUPERHERO;
  payload: string;
}

type SuperheroAction = GetSuperherosAction | AddSuperheroAction | DeleteSuperheroAction;

// ===========================================
// TODO: Implement Reducer
// ===========================================

/**
 * TODO: Implement the reducer to handle all three actions
 *
 * GET_SUPERHEROS: Load the hardcoded superheroData into state
 * ADD_SUPERHERO: Add a new superhero to the list (generate id and avatar)
 * DELETE_SUPERHERO: Remove a superhero by id
 */
const superheroReducer = (state = initialState, action: SuperheroAction): SuperheroState => {
  switch (action.type) {
    case GET_SUPERHEROS:
      // TODO: Return state with superheroData loaded
      return state;

    case ADD_SUPERHERO:
      // TODO: Add new superhero to the list
      // Hint: Generate id with Date.now().toString()
      // Hint: Generate avatar with `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&size=200`
      return state;

    case DELETE_SUPERHERO:
      // TODO: Remove superhero with matching id
      return state;

    default:
      return state;
  }
};

export default superheroReducer;
