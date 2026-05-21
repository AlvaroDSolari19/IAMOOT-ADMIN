import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Form, Table } from 'react-bootstrap';

import api from '../services/api';

function Semifinals() {

    const semifinalResults = [
        {
            teamID: '12',
            universityName: 'Universidad de Buenos Aires',
            teamRole: 'State',
            semifinalAverage: 91.5
        },
        {
            teamID: '3',
            universityName: 'Harvard University',
            teamRole: 'Victim',
            semifinalAverage: 89.25
        },
        {
            teamID: '1',
            universityName: 'Georgetown University',
            teamRole: 'State',
            semifinalAverage: 88.75
        },
        {
            teamID: '27',
            universityName: 'Universidade de São Paulo',
            teamRole: 'Victim',
            semifinalAverage: 92.1
        }
    ];

    const navigate = useNavigate();

    const [semifinalMatches, setSemifinalMatches] = useState([]);
    const [isLoadingMatches, setIsLoadingMatches] = useState(true);
    const [matchesError, setMatchesError] = useState('');

    const [selectedView, setSelectedView] = useState('matches');
    const [selectedRole, setSelectedRole] = useState('ALL');

    useEffect(() => {
        const getSemifinalMatches = async () => {
            try {
                const semifinalMatchesResponse = await api.get('/api/admin/oral/semifinals/matches');
                setSemifinalMatches(semifinalMatchesResponse.data.semifinalMatches || []);
            } catch (error) {
                console.error('Semifinal matches fetch error: ', error);
                setMatchesError('Failed to load semifinal matches.');
            } finally {
                setIsLoadingMatches(false);
            }
        }

        getSemifinalMatches();
    }, []);

    const filteredSemifinalResults = semifinalResults.filter((currentTeam) => {
        if (selectedRole === 'ALL') {
            return true;
        }

        return currentTeam.teamRole === selectedRole;
    });

    const handleMatchClick = (matchID) => {
        navigate(`/oral/semifinals/match/${matchID}`);
    }

    const sortedSemifinalResults = [...filteredSemifinalResults].sort((firstTeam, secondTeam) => {
        return secondTeam.semifinalAverage - firstTeam.semifinalAverage;
    });

    return (
        <div>
            <Card className='text-center mb-3'>
                <Card.Header as='h1' className='display-5 fw-bold'>Semifinals</Card.Header>
            </Card>

            <div className='px-4 mb-3'>
                <div className='row g-2'>
                    <div className='col-6'>
                        <Button className='w-100' active={selectedView === 'matches'} onClick={() => setSelectedView('matches')}>Matches</Button>
                    </div>

                    <div className='col-6'>
                        <Button className='w-100' active={selectedView === 'results'} onClick={() => setSelectedView('results')}>Results</Button>
                    </div>
                </div>
            </div>

            <div className='px-4'>
                {selectedView === 'matches' && (
                    <>
                        {isLoadingMatches && (
                            <p className='text-center'>Loading semifinal matches...</p>
                        )}

                        {matchesError && (
                            <p className='text-center text-danger fw-semibold'>{matchesError}</p>
                        )}

                        {!isLoadingMatches && !matchesError && (


                            <Table striped bordered hover>
                                <thead>
                                    <tr>
                                        <th style={{ whiteSpace: 'nowrap' }}>Match ID</th>
                                        <th>Victim</th>
                                        <th>State</th>
                                        <th style={{ whiteSpace: 'nowrap' }}>Day & Time</th>
                                        <th style={{ whiteSpace: 'nowrap' }}>Classroom</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {semifinalMatches.map((currentMatch) => (
                                        <tr key={currentMatch.matchID} style={{ cursor: 'pointer' }} onClick={() => handleMatchClick(currentMatch.matchID)}>
                                            <td style={{ whiteSpace: 'nowrap' }}>{currentMatch.matchID}</td>
                                            <td>{currentMatch.victimTeamUniversity} ({currentMatch.victimTeam})</td>
                                            <td>{currentMatch.stateTeamUniversity} ({currentMatch.stateTeam})</td>
                                            <td style={{ whiteSpace: 'nowrap' }}>{currentMatch.matchDay} at {currentMatch.matchTime}</td>
                                            <td style={{ whiteSpace: 'nowrap' }}>{currentMatch.roomNumber}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        )}
                    </>
                )}

                {selectedView === 'results' && (
                    <>
                        <div className='mb-3'>
                            <Form.Group>
                                <Form.Label className='fw-bold'>Filter by Role</Form.Label>
                                <Form.Select value={selectedRole} onChange={(event) => setSelectedRole(event.target.value)}>
                                    <option value='ALL'>All Roles</option>
                                    <option value='State'>State</option>
                                    <option value='Victim'>Victim</option>
                                </Form.Select>
                            </Form.Group>
                        </div>

                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>Team ID</th>
                                    <th>University</th>
                                    <th>Role</th>
                                    <th>Semifinal Average</th>
                                </tr>
                            </thead>

                            <tbody>
                                {sortedSemifinalResults.map((currentTeam) => (
                                    <tr key={currentTeam.teamID}>
                                        <td>{currentTeam.teamID}</td>
                                        <td>{currentTeam.universityName}</td>
                                        <td>{currentTeam.teamRole}</td>
                                        <td>{currentTeam.semifinalAverage}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </>
                )}
            </div>

            <div className='d-grid gap-3 px-4'>
                <Button onClick={() => navigate('/oral')}>Return to Oral Competition</Button>
                <Button variant='danger' onClick={() => navigate('/')}>Logout</Button>
            </div>

        </div>
    )
}

export default Semifinals; 