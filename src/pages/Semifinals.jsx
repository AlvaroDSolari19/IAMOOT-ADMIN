import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Form, Table } from 'react-bootstrap';

import api from '../services/api';

function Semifinals() {

    const navigate = useNavigate();

    const [semifinalMatches, setSemifinalMatches] = useState([]);
    const [isLoadingMatches, setIsLoadingMatches] = useState(true);
    const [matchesError, setMatchesError] = useState('');

    const [semifinalResults, setSemifinalResults] = useState([]);
    const [isLoadingResults, setIsLoadingResults] = useState(true);
    const [resultsError, setResultsError] = useState('');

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

    useEffect(() => {
        const getSemifinalResults = async () => {
            try {
                const semifinalResultsResponse = await api.get('/api/admin/oral/semifinals/results');
                setSemifinalResults(semifinalResultsResponse.data.semifinalResults || []);
            } catch (error) {
                console.error('Semifinal results error: ', error);
                setResultsError('Failed to load semifinal results.');
            } finally {
                setIsLoadingResults(false);
            }
        }

        getSemifinalResults();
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

    const formatScore = (scoreValue) => {
        if (scoreValue === null || scoreValue === undefined) return 'N/A';
        return Number.isInteger(scoreValue) ? scoreValue : scoreValue.toFixed(2);
    }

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

                        {isLoadingResults && (
                            <p className='text-center'>Loading semifinal results...</p>
                        )}

                        {resultsError && (
                            <p className='text-center text-danger fw-semibold'>{matchesError}</p>
                        )}

                        {!isLoadingResults && !resultsError && (
                            <Table striped bordered hover>
                                <thead>
                                    <tr>
                                        <th>Team ID</th>
                                        <th>University</th>
                                        <th>Role</th>
                                        <th>Speaker 1</th>
                                        <th style={{ whiteSpace: 'nowrap' }}>Speaker 1 Avg</th>
                                        <th>Speaker 2</th>
                                        <th style={{ whiteSpace: 'nowrap' }}>Speaker 2 Avg</th>
                                        <th style={{ whiteSpace: 'nowrap' }}>Team Avg</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredSemifinalResults.map((currentTeam) => (
                                        <tr key={currentTeam.teamID}>
                                            <td>{currentTeam.teamID}</td>
                                            <td>{currentTeam.universityName}</td>
                                            <td>{currentTeam.teamRole}</td>
                                            <td>{currentTeam.speakerOneName}</td>
                                            <td style={{ whiteSpace: 'nowrap' }}>{formatScore(currentTeam.speakerOneAverage)}</td>
                                            <td>{currentTeam.speakerTwoName}</td>
                                            <td style={{ whiteSpace: 'nowrap' }}>{formatScore(currentTeam.speakerTwoAverage)}</td>
                                            <td style={{ whiteSpace: 'nowrap' }}>{formatScore(currentTeam.semifinalAverage)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        )}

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