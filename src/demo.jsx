{value === 0 && (
    <div>
      <Grid
        container
        spacing={2}
        style={{
          // backgroundColor:'red',
          marginTop: "1vh",
        }}
      >
        <Grid xs={12} sm={4} md={4} item>
          <motion.div
            initial="hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Card
              elevation={4}
              style={{
                marginLeft: "1%",
                border: ".5px solid transparent",
                borderRadius: "10px",
              }}
            >


              <Grid
                style={{
                  width: "100%",
                  height: "50vh",
                  backgroundColor: "#e9f4f7",

                }}
              >
                <Box sx={{
                  width: "100%",
                  height: "50vh",
                  // justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "green",
                  // backgroundColor: "#e9f4f7",

                  display: "flex",
                  flexDirection: "column",
                }}>
                  <Typography
                    variant="h6"

                    component="div"
                    sx={{
                      width: "100%",
                      padding: "17px",
                      background: "#7fd1eb",
                      marginBottom: "6.5%",
                      textAlign: 'center'
                    }}
                  >
                    Zone
                  </Typography>

                  {chartData && chartData.length < 0 ? (
                    <PieChart

                      series={[
                        {
                          data: chartData.map((item:any) => ({
                            id: item.id, // Ensure each item has a unique identifier
                            value: item.value, // Assuming each data item has a value field
                            label: item.label, // Label for the chart item
                          })),
                          highlightScope: {
                            faded: "global",
                            highlighted: "item",
                          },
                          faded: {
                            innerRadius: 30,
                            additionalRadius: -30,
                            color: "gray",
                          },
                        },
                      ]}
                      height={220}
                      onItemClick={(e: any, d: any) => {
                        const clickedData = chartData[d.dataIndex]; // Get the clicked data item
                        zoneModal(clickedData);
                        setVisible(true);
                      }}
                    />
                  ) : (
                    <PieChartShimmer />
                    // <Typography variant="body2" color="textSecondary" >
                    //   No data found
                    // </Typography>
                  )}
                </Box>
              </Grid>
            </Card>
          </motion.div>
        </Grid>